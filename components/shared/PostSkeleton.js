import React from 'react';
import ContentLoader, { Rect, Circle } from 'react-content-loader/native';

export const PostSkeleton = () => (
  <ContentLoader 
    speed={2}
    width={400}
    height={200}
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb"
  >
    <Rect x="0" y="70" rx="15" ry="15" width="400" height="200" />
  </ContentLoader>
);