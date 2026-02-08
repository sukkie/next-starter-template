// 체형 정보 타입
export type Gender = 'male' | 'female';

export type BodyType = 'slim' | 'average' | 'chubby' | 'muscular';

export type SkinTone = 'fair' | 'medium' | 'tan' | 'dark';

export type ShoulderWidth = 'narrow' | 'average' | 'broad';

// 성별에 따른 체형 비율
export type MaleBodyShape = 'inverted_triangle' | 'rectangle' | 'trapezoid' | 'round';
export type FemaleBodyShape = 'hourglass' | 'triangle' | 'inverted_triangle' | 'rectangle' | 'round';
export type BodyShape = MaleBodyShape | FemaleBodyShape;

export interface BodyInfo {
  gender: Gender;
  height: number; // cm
  weight: number; // kg
  bodyType: BodyType;
  skinTone: SkinTone;
  shoulderWidth: ShoulderWidth;
  bodyShape: BodyShape;
}

// 체형 고민
export type BodyConcern =
  | 'protruding_belly'
  | 'lower_body_obesity'
  | 'small_upper_body'
  | 'short_legs'
  | 'narrow_shoulders'
  | 'thick_arms'
  | 'thick_thighs'
  | 'short_neck'
  | 'none';

// 스타일 옵션
export type StyleOption =
  | 'casual'
  | 'formal'
  | 'street'
  | 'minimal'
  | 'vintage'
  | 'sporty'
  | 'romantic'
  | 'modern';

// TPO
export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';
export type PlaceType = 'office' | 'cafe' | 'restaurant' | 'outdoor' | 'party' | 'date' | 'shopping';
export type OccasionType = 'daily' | 'meeting' | 'date' | 'party' | 'wedding' | 'interview' | 'casual_outing';

export interface TPO {
  time: TimeOfDay;
  place: PlaceType;
  occasion: OccasionType;
}

// AI 분석 결과
export interface Color {
  name: string;
  hex: string;
  usage: string; // 사용처 설명
}

export interface Accessory {
  name: string;
  reason: string; // 추천 이유
}

export interface CoordinateAnalysis {
  stylingTips: string[]; // 5-7개의 스타일링 팁
  accessories: Accessory[]; // 추천 액세서리
  colorPalette: Color[]; // 컬러 팔레트
  comment: string; // 전체 코멘트
}

// 전체 폼 데이터
export interface CoordinateFormData {
  bodyInfo: BodyInfo;
  bodyConcerns: BodyConcern[];
  styles: StyleOption[];
  tpo: TPO;
}

// API 응답 타입
export interface CoordinateResponse {
  analysis: CoordinateAnalysis;
  imageUrls?: string[];
}
