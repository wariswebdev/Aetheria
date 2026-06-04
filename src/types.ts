/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Story {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  date: string;
  content: string[];
}

export interface Soundscape {
  id: string;
  title: string;
  description: string;
  audioUrl?: string; // Media URL if streaming
  synthType?: 'wind' | 'rain' | 'forest' | 'bowl' | 'ocean'; // Synthesized Web Audio
  icon: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
}
