import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const channelRef = useRef(null);
  const pollingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!currentUser?.id) {
      setNotifications([]);
      setUnreadCount(0);
      if (pollingTimeoutRef.current) clearTimeout(pollingTimeoutRef.current);
      return;
    }
    fetchNotifications(currentUser.id);
    subscribeNotifications(currentUser.id);
    // Fallback polling ทุก 10 วินาที เผื่อ real-time ช้า
    startPolling(currentUser.id);
    return () => {
      if (channelRef.current) supabase.removeChannel(channelRef.current);
      if (pollingTimeoutRef.current) clearTimeout(pollingTimeoutRef.current);
    };
  }, [currentUser?.id]);

  const fetchNotifications = async (userId) => {
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(50);
    if (data) {
      setNotifications(data);
      setUnreadCount(data.filter(n => !n.is_read).length);
    }
  };

  const subscribeNotifications = (userId) => {
    const channel = supabase
      .channel(`notifications:${userId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${userId}`,
      }, (payload) => {
        setNotifications(prev => [payload.new, ...prev]);
        setUnreadCount(prev => prev + 1);
      })
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${userId}`,
      }, (payload) => {
        setNotifications(prev =>
          prev.map(n => n.id === payload.new.id ? payload.new : n)
        );
        setUnreadCount(prev => {
          const oldUnread = payload.old.is_read;
          const newUnread = payload.new.is_read;
          if (oldUnread && !newUnread) return prev + 1;
          if (!oldUnread && newUnread) return Math.max(0, prev - 1);
          return prev;
        });
      })
      .subscribe();
    channelRef.current = channel;
  };

  const startPolling = (userId) => {
    const poll = async () => {
      await fetchNotifications(userId);
      pollingTimeoutRef.current = setTimeout(poll, 10000); // ตรวจสอบทุก 10 วินาที
    };
    pollingTimeoutRef.current = setTimeout(poll, 10000);
  };

  const markAllRead = async () => {
    if (!currentUser?.id) return;
    await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', currentUser.id)
      .eq('is_read', false);
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    setUnreadCount(0);
  };

  const markOneRead = async (id) => {
    await supabase.from('notifications').update({ is_read: true }).eq('id', id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  return (
    <UserContext.Provider value={{
      currentUser, setCurrentUser,
      cart, setCart,
      notifications, unreadCount,
      markAllRead, markOneRead,
      refreshNotifications: () => fetchNotifications(currentUser?.id),
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}