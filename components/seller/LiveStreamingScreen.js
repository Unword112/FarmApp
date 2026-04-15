import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../lib/supabase';
import { useVideoPlayer, VideoView } from 'expo-video';

const GREEN = '#4CAF50';

export default function LiveStreamingScreen({ route, navigation }) {
    const { liveSession, streamKey } = route.params;
    const [messages, setMessages] = useState([]);
    const scrollViewRef = useRef();

    // 1. ตัวเล่นวิดีโอสำหรับ Monitor ภาพตัวเอง
    const player = useVideoPlayer(liveSession.image_url, (player) => {
        player.loop = true;
        player.play();
    });

    useEffect(() => {
        // ดึงคอมเมนต์เริ่มต้น
        fetchInitialComments();

        // 2. สมัครรับข้อมูลใหม่ (Realtime) เฉพาะของไลฟ์ตัวเอง
        const channel = supabase
            .channel(`chat:${liveSession.id}`)
            .on('postgres_changes', {
                event: 'INSERT',
                schema: 'public',
                table: 'comments',
                filter: `live_id=eq.${liveSession.id}`,
            }, (payload) => {
                setMessages((prev) => [...prev, payload.new]);
            })
            .subscribe();

        return () => supabase.removeChannel(channel);
    }, [liveSession.id]);

    const fetchInitialComments = async () => {
        const { data } = await supabase
            .from('comments')
            .select('*')
            .eq('live_id', liveSession.id)
            .order('created_at', { ascending: true });
        if (data) setMessages(data);
    };

    const copyToClipboard = async (text, label) => {
        await Clipboard.setStringAsync(text);
        Alert.alert("คัดลอกแล้ว", `${label} ถูกคัดลอกลงคลิปบอร์ดแล้ว`);
    };

    const handleEndLive = async () => {
        Alert.alert("จบการไลฟ์", "คุณต้องการปิดการถ่ายทอดสดใช่หรือไม่?", [
            { text: "ยกเลิก", style: "cancel" },
            {
                text: "ยืนยัน",
                style: "destructive",
                onPress: async () => {
                    const { error } = await supabase
                        .from('live_sessions')
                        .update({ is_live: false })
                        .eq('id', liveSession.id);

                    if (!error) navigation.navigate('SellerHome');
                }
            }
        ]);
    };

    return (
        <SafeAreaView style={styles.safe}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Seller Control Room</Text>
                <TouchableOpacity onPress={handleEndLive}>
                    <Ionicons name="close" size={28} color="#333" />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                
                {/* 3. Monitor Section (ดูภาพตัวเอง) */}
                <View style={styles.monitorSection}>
                    <VideoView
                        style={styles.monitorVideo}
                        player={player}
                        contentFit="cover"
                        nativeControls={false}
                    />
                    <View style={styles.monitorBadge}>
                        <View style={styles.dot} />
                        <Text style={styles.monitorText}>LIVE MONITOR (FROM SERVER)</Text>
                    </View>
                </View>

                {/* Status Card */}
                <View style={styles.statusCard}>
                    <Text style={styles.sessionTitle}>{liveSession?.title}</Text>
                    <Text style={styles.hintText}>
                        *ภาพอาจดีเลย์ 5-10 วินาทีตามระบบ Streaming
                    </Text>
                </View>

                {/* 4. Real-time Chat Dashboard (แสดงคอมเมนต์) */}
                <View style={styles.liveDashboard}>
                    <Text style={styles.chatTitle}>💬 Real-time Chat</Text>
                    <ScrollView
                        ref={scrollViewRef}
                        onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
                        style={styles.chatArea}
                        nestedScrollEnabled={true}
                    >
                        {messages.length === 0 ? (
                            <Text style={styles.emptyChat}>ยังไม่มีข้อความจากลูกค้า...</Text>
                        ) : (
                            messages.map((m, i) => (
                                <View key={i} style={styles.msgItem}>
                                    <Text style={styles.msgUser}>{m.user_name}: </Text>
                                    <Text style={styles.msgText}>{m.text}</Text>
                                </View>
                            ))
                        )}
                    </ScrollView>
                </View>

                {/* Config Toggle (กุญแจ) */}
                <View style={styles.configBox}>
                    <Text style={styles.configLabel}>Stream Key สำหรับแอป Larix</Text>
                    <View style={styles.row}>
                        <Text style={styles.value} numberOfLines={1}>{streamKey}</Text>
                        <TouchableOpacity 
                            style={styles.copyBtn}
                            onPress={() => copyToClipboard(streamKey, 'Stream Key')}
                        >
                            <Ionicons name="copy-outline" size={20} color={GREEN} />
                            <Text style={styles.copyText}>Copy</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                
                <View style={{ height: 40 }} />
            </ScrollView>

            {/* ปุ่มจบไลฟ์ถาวร */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.endBtn} onPress={handleEndLive}>
                    <Text style={styles.endBtnText}>STOP SESSION</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#F8F9FA' },
    header: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEE'
    },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    container: { flex: 1, padding: 16 },
    statusCard: {
        backgroundColor: '#fff', padding: 20, borderRadius: 16,
        alignItems: 'center', marginBottom: 15, elevation: 2
    },
    sessionTitle: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
    hintText: { fontSize: 12, color: '#999', marginTop: 8 },
    
    // Monitor Styles
    monitorSection: {
        width: '100%',
        height: 220,
        backgroundColor: '#000',
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 16,
        position: 'relative',
    },
    monitorVideo: { width: '100%', height: '100%' },
    monitorBadge: {
        position: 'absolute', top: 12, left: 12, backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 10, paddingVertical: 5, borderRadius: 4, flexDirection: 'row', alignItems: 'center',
    },
    dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF5252', marginRight: 6 },
    monitorText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },

    // Chat Styles
    liveDashboard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, height: 320, marginBottom: 15 },
    chatTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#333' },
    chatArea: { flex: 1, backgroundColor: '#F9F9F9', borderRadius: 10, padding: 10 },
    msgItem: { flexDirection: 'row', marginBottom: 8, flexWrap: 'wrap' },
    msgUser: { fontWeight: 'bold', color: GREEN },
    msgText: { color: '#444' },
    emptyChat: { textAlign: 'center', color: '#AAA', marginTop: 20 },

    configToggle: { padding: 15, alignItems: 'center' },
    configToggleText: { color: '#888', textDecorationLine: 'underline', fontSize: 13 },

    footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#EEE' },
    endBtn: { backgroundColor: '#FF5252', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
    endBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    configBox: { 
        backgroundColor: '#fff', 
        borderRadius: 16, 
        padding: 16, 
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#E8F5E9' // ตัดขอบสีเขียวอ่อนให้ดูเด่น
    },
    configLabel: { 
        fontSize: 12, 
        color: '#888', 
        marginBottom: 8, 
        fontWeight: '700',
        textTransform: 'uppercase'
    },
    row: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
    },
    value: { 
        fontSize: 14, 
        color: '#333', 
        flex: 1, 
        marginRight: 10,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' // ใช้ฟอนต์รหัสให้ก๊อปง่าย
    },
    copyBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F9F0',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8
    },
    copyText: {
        color: GREEN,
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 4
    },
});