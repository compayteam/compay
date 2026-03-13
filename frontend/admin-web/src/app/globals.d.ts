import React from 'react';

// css.d.ts
declare module "*.css";
declare module "*.module.css";

declare global {
  namespace JSX {
    interface Element extends React.JSX.Element {}
    interface IntrinsicElements extends React.JSX.IntrinsicElements {}
  }
}
