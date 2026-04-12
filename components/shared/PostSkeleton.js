import React from 'react';
import ContentLoader, { Rect, Circle } from 'react-content-loader/native';

export const PostSkeleton = () => (
  <ContentLoader 
    speed={2}
    width={400}
    height={300}
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb"
  >
    <Circle cx="25" cy="25" r="25" />
    <Rect x="65" y="10" rx="4" ry="4" width="150" height="15" />
    <Rect x="0" y="70" rx="15" ry="15" width="350" height="200" />
  </ContentLoader>
);