/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PolaroidPhoto {
  id: string;
  url: string;
  caption: string;
  date?: string;
  rotation?: number; // tilt angle for scattered look
}

export interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  type: 'heart' | 'sparkle' | 'star';
  color: string;
}
