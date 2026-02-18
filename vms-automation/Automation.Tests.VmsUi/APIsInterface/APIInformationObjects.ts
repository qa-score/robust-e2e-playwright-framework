export interface sentHistoryResponse {
  emails_sent: number;
  emails_sending: number;
  sent_email_blast_id: number;
  sender_id: number;
  organization_id: number;
  event_id: number;
  date_sent: string;
  sender_email: string;
  sender_name: string;
  subject: string;
  message: string;
  message_type_id: number;
  template_id: number | null;
  reply_to_email_id: number;
  reply_to_email: string;
  attachments: Attachment[];
  bounces: number;
}
interface Attachment {
  name: string;
  url: string;
}
