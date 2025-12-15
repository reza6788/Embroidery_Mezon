import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  content: string;
  rating: number;
}

export enum StitchType {
  SATIN = 'Satin',
  FILL = 'Tatami Fill',
  RUNNING = 'Running Stitch',
  PUFF = '3D Puff',
  APPLIQUE = 'Applique'
}

export interface DesignSuggestion {
  threadColors: { name: string; hex: string }[];
  recommendedStitch: string;
  placementIdea: string;
  technicalAdvice: string;
}