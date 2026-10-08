/**
 * Single source of truth for analytics events.
 * Add a new event here and `track()` will type-check its parameters everywhere.
 */
export interface EventMap {
  page_view: { page_path: string; page_title: string; page_type?: string };
  cta_click: { cta_id: string; cta_text: string; location: string; destination?: string };
  nav_click: { link_text: string; location: string; destination?: string };
  carousel_change: { carousel_id: string; item_index: number; item_id?: string };
  case_study_click: { slug: string };
  form_view: { form_id: string };
  form_start: { form_id: string };
  form_submit: { form_id: string; success: boolean; error?: string };
  lead_created: { form_id: string; event_id: string };
  video_start: { video_id: string };
  video_complete: { video_id: string };
  outbound_click: { url: string; link_text: string };
  download: { url: string; file_name: string };
  consent_update: { analytics: boolean; marketing: boolean };
}

export type EventName = keyof EventMap;
