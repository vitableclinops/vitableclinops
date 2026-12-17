export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      agencies: {
        Row: {
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      agency_contacts: {
        Row: {
          agency_id: string
          contact_name: string
          created_at: string
          email: string | null
          id: string
          notes: string | null
          phone: string | null
          preferred_contact_method: string | null
          role_title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          contact_name: string
          created_at?: string
          email?: string | null
          id?: string
          notes?: string | null
          phone?: string | null
          preferred_contact_method?: string | null
          role_title?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          contact_name?: string
          created_at?: string
          email?: string | null
          id?: string
          notes?: string | null
          phone?: string | null
          preferred_contact_method?: string | null
          role_title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_contacts_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_documents: {
        Row: {
          agency_id: string
          created_at: string
          document_name: string
          document_type: string
          effective_date: string | null
          expiration_date: string | null
          file_size: number | null
          id: string
          mime_type: string | null
          notes: string | null
          storage_path: string
          updated_at: string
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          document_name: string
          document_type?: string
          effective_date?: string | null
          expiration_date?: string | null
          file_size?: number | null
          id?: string
          mime_type?: string | null
          notes?: string | null
          storage_path: string
          updated_at?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          agency_id?: string
          created_at?: string
          document_name?: string
          document_type?: string
          effective_date?: string | null
          expiration_date?: string | null
          file_size?: number | null
          id?: string
          mime_type?: string | null
          notes?: string | null
          storage_path?: string
          updated_at?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agency_documents_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_audit_log: {
        Row: {
          action: string
          changes: Json | null
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          ip_address: string | null
          performed_by: string | null
          performed_by_name: string | null
          performed_by_role: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changes?: Json | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          ip_address?: string | null
          performed_by?: string | null
          performed_by_name?: string | null
          performed_by_role?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          changes?: Json | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          ip_address?: string | null
          performed_by?: string | null
          performed_by_name?: string | null
          performed_by_role?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agreement_audit_log_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_audit_log_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_audit_log_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_notifications: {
        Row: {
          agreement_id: string
          created_at: string
          delivered: boolean | null
          error_message: string | null
          id: string
          notification_type: Database["public"]["Enums"]["notification_type"]
          recipient_email: string
          recipient_name: string | null
          resend_message_id: string | null
          sent_at: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          agreement_id: string
          created_at?: string
          delivered?: boolean | null
          error_message?: string | null
          id?: string
          notification_type: Database["public"]["Enums"]["notification_type"]
          recipient_email: string
          recipient_name?: string | null
          resend_message_id?: string | null
          sent_at?: string | null
          subject: string
        }
        Update: {
          agreement_id?: string
          created_at?: string
          delivered?: boolean | null
          error_message?: string | null
          id?: string
          notification_type?: Database["public"]["Enums"]["notification_type"]
          recipient_email?: string
          recipient_name?: string | null
          resend_message_id?: string | null
          sent_at?: string | null
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "agreement_notifications_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_notifications_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_providers: {
        Row: {
          agreement_id: string
          box_sign_signer_id: string | null
          chart_review_url: string | null
          created_at: string
          id: string
          is_active: boolean | null
          medallion_document_url: string | null
          provider_email: string
          provider_id: string | null
          provider_name: string
          provider_npi: string | null
          removed_at: string | null
          removed_reason: string | null
          signature_status: string | null
          signed_at: string | null
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          agreement_id: string
          box_sign_signer_id?: string | null
          chart_review_url?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          medallion_document_url?: string | null
          provider_email: string
          provider_id?: string | null
          provider_name: string
          provider_npi?: string | null
          removed_at?: string | null
          removed_reason?: string | null
          signature_status?: string | null
          signed_at?: string | null
          start_date?: string | null
        }
        Update: {
          agreement_id?: string
          box_sign_signer_id?: string | null
          chart_review_url?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          medallion_document_url?: string | null
          provider_email?: string
          provider_id?: string | null
          provider_name?: string
          provider_npi?: string | null
          removed_at?: string | null
          removed_reason?: string | null
          signature_status?: string | null
          signed_at?: string | null
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agreement_providers_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_providers_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_tasks: {
        Row: {
          agreement_id: string | null
          archived_at: string | null
          archived_by: string | null
          archived_reason: string | null
          assigned_at: string | null
          assigned_role: string | null
          assigned_to: string | null
          assigned_to_name: string | null
          auto_trigger: string | null
          blocked_reason: string | null
          blocked_until: string | null
          blockers: string | null
          category: Database["public"]["Enums"]["agreement_task_category"]
          checklist_items: Json | null
          completed_at: string | null
          completed_by: string | null
          compliance_risk: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          escalated: boolean | null
          escalated_at: string | null
          escalated_by: string | null
          expected_outcome: string | null
          external_url: string | null
          id: string
          is_auto_generated: boolean | null
          is_required: boolean | null
          links_json: Json | null
          meeting_id: string | null
          notes: string | null
          notification_sent_at: string | null
          notification_status: string | null
          physician_id: string | null
          priority: string | null
          provider_id: string | null
          related_event_id: string | null
          requires_upload: boolean
          sort_order: number | null
          started_at: string | null
          state_abbreviation: string | null
          state_name: string | null
          status: Database["public"]["Enums"]["agreement_task_status"]
          task_purpose: string | null
          title: string
          transfer_id: string | null
          transfer_provider_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agreement_id?: string | null
          archived_at?: string | null
          archived_by?: string | null
          archived_reason?: string | null
          assigned_at?: string | null
          assigned_role?: string | null
          assigned_to?: string | null
          assigned_to_name?: string | null
          auto_trigger?: string | null
          blocked_reason?: string | null
          blocked_until?: string | null
          blockers?: string | null
          category?: Database["public"]["Enums"]["agreement_task_category"]
          checklist_items?: Json | null
          completed_at?: string | null
          completed_by?: string | null
          compliance_risk?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          escalated?: boolean | null
          escalated_at?: string | null
          escalated_by?: string | null
          expected_outcome?: string | null
          external_url?: string | null
          id?: string
          is_auto_generated?: boolean | null
          is_required?: boolean | null
          links_json?: Json | null
          meeting_id?: string | null
          notes?: string | null
          notification_sent_at?: string | null
          notification_status?: string | null
          physician_id?: string | null
          priority?: string | null
          provider_id?: string | null
          related_event_id?: string | null
          requires_upload?: boolean
          sort_order?: number | null
          started_at?: string | null
          state_abbreviation?: string | null
          state_name?: string | null
          status?: Database["public"]["Enums"]["agreement_task_status"]
          task_purpose?: string | null
          title: string
          transfer_id?: string | null
          transfer_provider_id?: string | null
          updated_at?: string
        }
        Update: {
          agreement_id?: string | null
          archived_at?: string | null
          archived_by?: string | null
          archived_reason?: string | null
          assigned_at?: string | null
          assigned_role?: string | null
          assigned_to?: string | null
          assigned_to_name?: string | null
          auto_trigger?: string | null
          blocked_reason?: string | null
          blocked_until?: string | null
          blockers?: string | null
          category?: Database["public"]["Enums"]["agreement_task_category"]
          checklist_items?: Json | null
          completed_at?: string | null
          completed_by?: string | null
          compliance_risk?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          escalated?: boolean | null
          escalated_at?: string | null
          escalated_by?: string | null
          expected_outcome?: string | null
          external_url?: string | null
          id?: string
          is_auto_generated?: boolean | null
          is_required?: boolean | null
          links_json?: Json | null
          meeting_id?: string | null
          notes?: string | null
          notification_sent_at?: string | null
          notification_status?: string | null
          physician_id?: string | null
          priority?: string | null
          provider_id?: string | null
          related_event_id?: string | null
          requires_upload?: boolean
          sort_order?: number | null
          started_at?: string | null
          state_abbreviation?: string | null
          state_name?: string | null
          status?: Database["public"]["Enums"]["agreement_task_status"]
          task_purpose?: string | null
          title?: string
          transfer_id?: string | null
          transfer_provider_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agreement_tasks_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meeting_notification_emails"
            referencedColumns: ["meeting_id"]
          },
          {
            foreignKeyName: "agreement_tasks_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "supervision_meetings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_physician_id_fkey"
            columns: ["physician_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_physician_id_fkey"
            columns: ["physician_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_physician_id_fkey"
            columns: ["physician_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_related_event_id_fkey"
            columns: ["related_event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "agreement_transfers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_tasks_transfer_provider_id_fkey"
            columns: ["transfer_provider_id"]
            isOneToOne: false
            referencedRelation: "transfer_provider_status"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_transfers: {
        Row: {
          admin_override: boolean | null
          admin_override_at: string | null
          admin_override_by: string | null
          admin_override_reason: string | null
          affected_provider_count: number
          affected_provider_ids: string[]
          blocking_reasons: Json | null
          chart_review_frequency: string | null
          checklist_items: Json | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          effective_date: string | null
          first_meeting_scheduled_date: string | null
          id: string
          initiated_at: string
          initiated_by: string | null
          initiation_effective_date: string | null
          meeting_cadence: string | null
          new_agreement_renewal_date: string | null
          notes: string | null
          provider_message: string | null
          provider_message_sent_at: string | null
          provider_message_sent_by: string | null
          readiness_last_checked_at: string | null
          readiness_status: string
          source_agreement_id: string
          source_physician_email: string | null
          source_physician_id: string | null
          source_physician_name: string | null
          state_abbreviation: string
          state_name: string
          status: string
          target_agreement_id: string | null
          target_physician_email: string | null
          target_physician_id: string | null
          target_physician_name: string
          termination_effective_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_override?: boolean | null
          admin_override_at?: string | null
          admin_override_by?: string | null
          admin_override_reason?: string | null
          affected_provider_count?: number
          affected_provider_ids?: string[]
          blocking_reasons?: Json | null
          chart_review_frequency?: string | null
          checklist_items?: Json | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          effective_date?: string | null
          first_meeting_scheduled_date?: string | null
          id?: string
          initiated_at?: string
          initiated_by?: string | null
          initiation_effective_date?: string | null
          meeting_cadence?: string | null
          new_agreement_renewal_date?: string | null
          notes?: string | null
          provider_message?: string | null
          provider_message_sent_at?: string | null
          provider_message_sent_by?: string | null
          readiness_last_checked_at?: string | null
          readiness_status?: string
          source_agreement_id: string
          source_physician_email?: string | null
          source_physician_id?: string | null
          source_physician_name?: string | null
          state_abbreviation: string
          state_name: string
          status?: string
          target_agreement_id?: string | null
          target_physician_email?: string | null
          target_physician_id?: string | null
          target_physician_name: string
          termination_effective_date?: string | null
          updated_at?: string
        }
        Update: {
          admin_override?: boolean | null
          admin_override_at?: string | null
          admin_override_by?: string | null
          admin_override_reason?: string | null
          affected_provider_count?: number
          affected_provider_ids?: string[]
          blocking_reasons?: Json | null
          chart_review_frequency?: string | null
          checklist_items?: Json | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          effective_date?: string | null
          first_meeting_scheduled_date?: string | null
          id?: string
          initiated_at?: string
          initiated_by?: string | null
          initiation_effective_date?: string | null
          meeting_cadence?: string | null
          new_agreement_renewal_date?: string | null
          notes?: string | null
          provider_message?: string | null
          provider_message_sent_at?: string | null
          provider_message_sent_by?: string | null
          readiness_last_checked_at?: string | null
          readiness_status?: string
          source_agreement_id?: string
          source_physician_email?: string | null
          source_physician_id?: string | null
          source_physician_name?: string | null
          state_abbreviation?: string
          state_name?: string
          status?: string
          target_agreement_id?: string | null
          target_physician_email?: string | null
          target_physician_id?: string | null
          target_physician_name?: string
          termination_effective_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agreement_transfers_source_agreement_id_fkey"
            columns: ["source_agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_source_agreement_id_fkey"
            columns: ["source_agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_source_physician_id_fkey"
            columns: ["source_physician_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_source_physician_id_fkey"
            columns: ["source_physician_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_source_physician_id_fkey"
            columns: ["source_physician_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_target_agreement_id_fkey"
            columns: ["target_agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_target_agreement_id_fkey"
            columns: ["target_agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_target_physician_id_fkey"
            columns: ["target_physician_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_target_physician_id_fkey"
            columns: ["target_physician_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_transfers_target_physician_id_fkey"
            columns: ["target_physician_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      agreement_workflow_steps: {
        Row: {
          agreement_id: string
          completed_at: string | null
          completed_by: string | null
          created_at: string
          id: string
          notes: string | null
          started_at: string | null
          status: string
          step_description: string | null
          step_name: string
          step_number: number
        }
        ComputedFields: never
        Insert: {
          agreement_id: string
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          started_at?: string | null
          status?: string
          step_description?: string | null
          step_name: string
          step_number: number
        }
        Update: {
          agreement_id?: string
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          started_at?: string | null
          status?: string
          step_description?: string | null
          step_name?: string
          step_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "agreement_workflow_steps_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreement_workflow_steps_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_events: {
        Row: {
          attestation_due_days: number | null
          attestation_required: boolean | null
          completed_attestations: number | null
          created_at: string
          created_by: string | null
          description: string | null
          ends_at: string
          event_type: string
          id: string
          meeting_link: string | null
          newsletter_article_id: string | null
          parent_event_id: string | null
          recording_link: string | null
          recurrence_rule: string | null
          starts_at: string
          status: string
          timezone: string | null
          title: string
          total_providers: number | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          attestation_due_days?: number | null
          attestation_required?: boolean | null
          completed_attestations?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at: string
          event_type?: string
          id?: string
          meeting_link?: string | null
          newsletter_article_id?: string | null
          parent_event_id?: string | null
          recording_link?: string | null
          recurrence_rule?: string | null
          starts_at: string
          status?: string
          timezone?: string | null
          title: string
          total_providers?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          attestation_due_days?: number | null
          attestation_required?: boolean | null
          completed_attestations?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string
          event_type?: string
          id?: string
          meeting_link?: string | null
          newsletter_article_id?: string | null
          parent_event_id?: string | null
          recording_link?: string | null
          recurrence_rule?: string | null
          starts_at?: string
          status?: string
          timezone?: string | null
          title?: string
          total_providers?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calendar_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_newsletter_article_id_fkey"
            columns: ["newsletter_article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_parent_event_id_fkey"
            columns: ["parent_event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      collab_email_log: {
        Row: {
          agreement_id: string | null
          blocked_reason: string | null
          created_at: string
          email_id: string
          error_message: string | null
          id: string
          recipient_email: string
          recipient_type: string
          resend_id: string | null
          state_code: string | null
          status: string
          subject: string | null
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          agreement_id?: string | null
          blocked_reason?: string | null
          created_at?: string
          email_id: string
          error_message?: string | null
          id?: string
          recipient_email: string
          recipient_type: string
          resend_id?: string | null
          state_code?: string | null
          status: string
          subject?: string | null
          triggered_by?: string | null
        }
        Update: {
          agreement_id?: string | null
          blocked_reason?: string | null
          created_at?: string
          email_id?: string
          error_message?: string | null
          id?: string
          recipient_email?: string
          recipient_type?: string
          resend_id?: string | null
          state_code?: string | null
          status?: string
          subject?: string | null
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "collab_email_log_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "collab_email_log_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      collab_email_state_requirements: {
        Row: {
          chart_req: string
          collab_statute: string
          created_at: string
          meeting_req: string
          ongoing_req: string
          state_code: string
          state_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chart_req: string
          collab_statute: string
          created_at?: string
          meeting_req: string
          ongoing_req: string
          state_code: string
          state_name: string
          updated_at?: string
        }
        Update: {
          chart_req?: string
          collab_statute?: string
          created_at?: string
          meeting_req?: string
          ongoing_req?: string
          state_code?: string
          state_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      collaborative_agreements: {
        Row: {
          admin_override: boolean | null
          admin_override_at: string | null
          admin_override_by: string | null
          admin_override_reason: string | null
          agreement_document_url: string | null
          blocking_reasons: Json | null
          box_sign_request_id: string | null
          box_sign_status: string | null
          chart_review_frequency: string | null
          chart_review_required: boolean | null
          created_at: string
          created_by: string | null
          end_date: string | null
          id: string
          medallion_document_url: string | null
          medallion_id: string | null
          meeting_cadence: string | null
          next_renewal_date: string | null
          physician_email: string | null
          physician_id: string | null
          physician_name: string | null
          physician_npi: string | null
          physician_signed_at: string | null
          provider_email: string | null
          provider_id: string | null
          provider_message: string | null
          provider_message_sent_at: string | null
          provider_message_sent_by: string | null
          provider_name: string | null
          provider_npi: string | null
          readiness_last_checked_at: string | null
          readiness_status: string
          renewal_cadence: string | null
          source: string | null
          start_date: string | null
          state_abbreviation: string
          state_id: string
          state_name: string
          supervision_type: string | null
          terminated_at: string | null
          terminated_by: string | null
          termination_document_url: string | null
          termination_reason: string | null
          updated_at: string
          workflow_status: Database["public"]["Enums"]["agreement_workflow_status"]
        }
        ComputedFields: never
        Insert: {
          admin_override?: boolean | null
          admin_override_at?: string | null
          admin_override_by?: string | null
          admin_override_reason?: string | null
          agreement_document_url?: string | null
          blocking_reasons?: Json | null
          box_sign_request_id?: string | null
          box_sign_status?: string | null
          chart_review_frequency?: string | null
          chart_review_required?: boolean | null
          created_at?: string
          created_by?: string | null
          end_date?: string | null
          id?: string
          medallion_document_url?: string | null
          medallion_id?: string | null
          meeting_cadence?: string | null
          next_renewal_date?: string | null
          physician_email?: string | null
          physician_id?: string | null
          physician_name?: string | null
          physician_npi?: string | null
          physician_signed_at?: string | null
          provider_email?: string | null
          provider_id?: string | null
          provider_message?: string | null
          provider_message_sent_at?: string | null
          provider_message_sent_by?: string | null
          provider_name?: string | null
          provider_npi?: string | null
          readiness_last_checked_at?: string | null
          readiness_status?: string
          renewal_cadence?: string | null
          source?: string | null
          start_date?: string | null
          state_abbreviation: string
          state_id: string
          state_name: string
          supervision_type?: string | null
          terminated_at?: string | null
          terminated_by?: string | null
          termination_document_url?: string | null
          termination_reason?: string | null
          updated_at?: string
          workflow_status?: Database["public"]["Enums"]["agreement_workflow_status"]
        }
        Update: {
          admin_override?: boolean | null
          admin_override_at?: string | null
          admin_override_by?: string | null
          admin_override_reason?: string | null
          agreement_document_url?: string | null
          blocking_reasons?: Json | null
          box_sign_request_id?: string | null
          box_sign_status?: string | null
          chart_review_frequency?: string | null
          chart_review_required?: boolean | null
          created_at?: string
          created_by?: string | null
          end_date?: string | null
          id?: string
          medallion_document_url?: string | null
          medallion_id?: string | null
          meeting_cadence?: string | null
          next_renewal_date?: string | null
          physician_email?: string | null
          physician_id?: string | null
          physician_name?: string | null
          physician_npi?: string | null
          physician_signed_at?: string | null
          provider_email?: string | null
          provider_id?: string | null
          provider_message?: string | null
          provider_message_sent_at?: string | null
          provider_message_sent_by?: string | null
          provider_name?: string | null
          provider_npi?: string | null
          readiness_last_checked_at?: string | null
          readiness_status?: string
          renewal_cadence?: string | null
          source?: string | null
          start_date?: string | null
          state_abbreviation?: string
          state_id?: string
          state_name?: string
          supervision_type?: string | null
          terminated_at?: string | null
          terminated_by?: string | null
          termination_document_url?: string | null
          termination_reason?: string | null
          updated_at?: string
          workflow_status?: Database["public"]["Enums"]["agreement_workflow_status"]
        }
        Relationships: []
      }
      compliance_status_log: {
        Row: {
          computed_from: Json | null
          created_at: string
          id: string
          new_status: string
          previous_status: string | null
          provider_id: string
          reason: string | null
          state_abbreviation: string
        }
        ComputedFields: never
        Insert: {
          computed_from?: Json | null
          created_at?: string
          id?: string
          new_status: string
          previous_status?: string | null
          provider_id: string
          reason?: string | null
          state_abbreviation: string
        }
        Update: {
          computed_from?: Json | null
          created_at?: string
          id?: string
          new_status?: string
          previous_status?: string | null
          provider_id?: string
          reason?: string | null
          state_abbreviation?: string
        }
        Relationships: []
      }
      contractor_compliance_docs: {
        Row: {
          created_at: string
          doc_type: string
          id: string
          notes: string | null
          profile_id: string
          state_abbreviation: string
          status: string
          submitted_at: string | null
          updated_at: string
          verified_at: string | null
          verified_by_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doc_type: string
          id?: string
          notes?: string | null
          profile_id: string
          state_abbreviation: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_by_id?: string | null
        }
        Update: {
          created_at?: string
          doc_type?: string
          id?: string
          notes?: string | null
          profile_id?: string
          state_abbreviation?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_by_id?: string | null
        }
        Relationships: []
      }
      coverage_bridge_snapshots: {
        Row: {
          computed_at: string
          confidence: string
          coverage_ratio: number | null
          demand_hours: number
          demand_slots: number
          gap_slots: number
          id: string
          snapshot_date: string
          source_notes: string | null
          state_abbreviation: string
          status: string
          supply_hours: number
          supply_slots: number
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          confidence?: string
          coverage_ratio?: number | null
          demand_hours?: number
          demand_slots?: number
          gap_slots?: number
          id?: string
          snapshot_date: string
          source_notes?: string | null
          state_abbreviation: string
          status?: string
          supply_hours?: number
          supply_slots?: number
        }
        Update: {
          computed_at?: string
          confidence?: string
          coverage_ratio?: number | null
          demand_hours?: number
          demand_slots?: number
          gap_slots?: number
          id?: string
          snapshot_date?: string
          source_notes?: string | null
          state_abbreviation?: string
          status?: string
          supply_hours?: number
          supply_slots?: number
        }
        Relationships: []
      }
      coverage_outreach_log: {
        Row: {
          channel: string
          created_at: string
          email_message_id: string | null
          gap_hours: number | null
          id: string
          notes: string | null
          profile_id: string | null
          sent_at: string
          sent_by: string | null
          state_abbreviation: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          email_message_id?: string | null
          gap_hours?: number | null
          id?: string
          notes?: string | null
          profile_id?: string | null
          sent_at?: string
          sent_by?: string | null
          state_abbreviation: string
        }
        Update: {
          channel?: string
          created_at?: string
          email_message_id?: string | null
          gap_hours?: number | null
          id?: string
          notes?: string | null
          profile_id?: string | null
          sent_at?: string
          sent_by?: string | null
          state_abbreviation?: string
        }
        Relationships: [
          {
            foreignKeyName: "coverage_outreach_log_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_outreach_log_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_outreach_log_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_outreach_log_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_outreach_log_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_outreach_log_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      coverage_ping_log: {
        Row: {
          created_at: string
          delivery_status: string
          error_message: string | null
          gap_hours: number | null
          id: string
          message_preview: string | null
          recipient_name: string | null
          recipient_profile_id: string | null
          recipient_slack_user_id: string
          sent_by_name: string | null
          sent_by_slack_user_id: string | null
          slack_dm_channel_id: string | null
          slack_dm_message_ts: string | null
          source: string
          source_message_ts: string | null
          state_abbreviation: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_status?: string
          error_message?: string | null
          gap_hours?: number | null
          id?: string
          message_preview?: string | null
          recipient_name?: string | null
          recipient_profile_id?: string | null
          recipient_slack_user_id: string
          sent_by_name?: string | null
          sent_by_slack_user_id?: string | null
          slack_dm_channel_id?: string | null
          slack_dm_message_ts?: string | null
          source?: string
          source_message_ts?: string | null
          state_abbreviation: string
        }
        Update: {
          created_at?: string
          delivery_status?: string
          error_message?: string | null
          gap_hours?: number | null
          id?: string
          message_preview?: string | null
          recipient_name?: string | null
          recipient_profile_id?: string | null
          recipient_slack_user_id?: string
          sent_by_name?: string | null
          sent_by_slack_user_id?: string | null
          slack_dm_channel_id?: string | null
          slack_dm_message_ts?: string | null
          source?: string
          source_message_ts?: string | null
          state_abbreviation?: string
        }
        Relationships: [
          {
            foreignKeyName: "coverage_ping_log_recipient_profile_id_fkey"
            columns: ["recipient_profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_ping_log_recipient_profile_id_fkey"
            columns: ["recipient_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_ping_log_recipient_profile_id_fkey"
            columns: ["recipient_profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      demand_forecast: {
        Row: {
          created_at: string
          id: string
          imported_at: string
          projected_visits: number
          source: string | null
          state_abbreviation: string
          synced_at: string | null
          updated_at: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          imported_at?: string
          projected_visits?: number
          source?: string | null
          state_abbreviation: string
          synced_at?: string | null
          updated_at?: string
          week_start: string
        }
        Update: {
          created_at?: string
          id?: string
          imported_at?: string
          projected_visits?: number
          source?: string | null
          state_abbreviation?: string
          synced_at?: string | null
          updated_at?: string
          week_start?: string
        }
        Relationships: []
      }
      ehr_activation_events: {
        Row: {
          actor_id: string | null
          actor_name: string | null
          created_at: string
          event_type: string
          evidence_link: string | null
          id: string
          new_status: string | null
          notes: string | null
          previous_status: string | null
          provider_id: string
          state_abbreviation: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_name?: string | null
          created_at?: string
          event_type: string
          evidence_link?: string | null
          id?: string
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
          provider_id: string
          state_abbreviation: string
        }
        Update: {
          actor_id?: string | null
          actor_name?: string | null
          created_at?: string
          event_type?: string
          evidence_link?: string | null
          id?: string
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
          provider_id?: string
          state_abbreviation?: string
        }
        Relationships: []
      }
      enhancement_registry: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          priority: string
          requested_by: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          priority?: string
          requested_by?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          priority?: string
          requested_by?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      event_activity_log: {
        Row: {
          activity_type: string
          actor_id: string | null
          actor_name: string | null
          actor_role: string | null
          created_at: string
          description: string
          event_id: string
          id: string
          metadata: Json | null
        }
        ComputedFields: never
        Insert: {
          activity_type: string
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string | null
          created_at?: string
          description: string
          event_id: string
          id?: string
          metadata?: Json | null
        }
        Update: {
          activity_type?: string
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string | null
          created_at?: string
          description?: string
          event_id?: string
          id?: string
          metadata?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "event_activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_activity_log_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_attestations: {
        Row: {
          completed_at: string | null
          completed_by_user_id: string | null
          completion_source: string | null
          created_at: string
          due_at: string
          event_id: string
          id: string
          is_active_at_creation: boolean | null
          last_reminder_at: string | null
          notes: string | null
          pod_id: string | null
          provider_email: string | null
          provider_id: string
          provider_name: string
          reminder_count: number | null
          status: Database["public"]["Enums"]["attestation_status"]
          task_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_by_user_id?: string | null
          completion_source?: string | null
          created_at?: string
          due_at: string
          event_id: string
          id?: string
          is_active_at_creation?: boolean | null
          last_reminder_at?: string | null
          notes?: string | null
          pod_id?: string | null
          provider_email?: string | null
          provider_id: string
          provider_name: string
          reminder_count?: number | null
          status?: Database["public"]["Enums"]["attestation_status"]
          task_id?: string | null
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          completed_by_user_id?: string | null
          completion_source?: string | null
          created_at?: string
          due_at?: string
          event_id?: string
          id?: string
          is_active_at_creation?: boolean | null
          last_reminder_at?: string | null
          notes?: string | null
          pod_id?: string | null
          provider_email?: string | null
          provider_id?: string
          provider_name?: string
          reminder_count?: number | null
          status?: Database["public"]["Enums"]["attestation_status"]
          task_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_attestations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_attestations_pod_id_fkey"
            columns: ["pod_id"]
            isOneToOne: false
            referencedRelation: "pods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_attestations_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_attestations_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_attestations_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_attestations_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "agreement_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      external_agreements: {
        Row: {
          agency_id: string
          collaborative_agreement_status: string | null
          collaborative_agreement_type: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          document_reference: string | null
          document_title: string | null
          external_agreement_id: string
          external_provider_id: string
          id: string
          last_import_run_id: string | null
          notes: string | null
          supervision_end_date: string | null
          supervision_start_date: string | null
          supervision_state: string | null
          supervisor_external_id: string | null
          supervisor_license_number: string | null
          supervisor_name: string | null
          supervisor_npi: string | null
          supervisor_profession: string | null
          updated_at: string
          verified_as_of: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          collaborative_agreement_status?: string | null
          collaborative_agreement_type?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          document_reference?: string | null
          document_title?: string | null
          external_agreement_id: string
          external_provider_id: string
          id?: string
          last_import_run_id?: string | null
          notes?: string | null
          supervision_end_date?: string | null
          supervision_start_date?: string | null
          supervision_state?: string | null
          supervisor_external_id?: string | null
          supervisor_license_number?: string | null
          supervisor_name?: string | null
          supervisor_npi?: string | null
          supervisor_profession?: string | null
          updated_at?: string
          verified_as_of?: string | null
          verified_by?: string | null
        }
        Update: {
          agency_id?: string
          collaborative_agreement_status?: string | null
          collaborative_agreement_type?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          document_reference?: string | null
          document_title?: string | null
          external_agreement_id?: string
          external_provider_id?: string
          id?: string
          last_import_run_id?: string | null
          notes?: string | null
          supervision_end_date?: string | null
          supervision_start_date?: string | null
          supervision_state?: string | null
          supervisor_external_id?: string | null
          supervisor_license_number?: string | null
          supervisor_name?: string | null
          supervisor_npi?: string | null
          supervisor_profession?: string | null
          updated_at?: string
          verified_as_of?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "external_agreements_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      external_import_runs: {
        Row: {
          agency_id: string | null
          counts: NonNullable<Json>
          created_at: string
          created_by: string | null
          diff: NonNullable<Json>
          dry_run: boolean
          file_name: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          counts?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          diff?: NonNullable<Json>
          dry_run?: boolean
          file_name?: string | null
          id?: string
        }
        Update: {
          agency_id?: string | null
          counts?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          diff?: NonNullable<Json>
          dry_run?: boolean
          file_name?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "external_import_runs_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      external_licenses: {
        Row: {
          agency_id: string
          certificate_type: string | null
          created_at: string
          document_reference: string | null
          expiration_basis: string | null
          expiration_date: string | null
          external_license_id: string
          external_provider_id: string
          id: string
          issue_date: string | null
          last_import_run_id: string | null
          license_number: string | null
          registration: string | null
          rx_authority: string | null
          state: string | null
          status: string | null
          updated_at: string
          using_compact: string | null
          verification_source: string | null
          verification_status: string | null
          verified_as_of: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          certificate_type?: string | null
          created_at?: string
          document_reference?: string | null
          expiration_basis?: string | null
          expiration_date?: string | null
          external_license_id: string
          external_provider_id: string
          id?: string
          issue_date?: string | null
          last_import_run_id?: string | null
          license_number?: string | null
          registration?: string | null
          rx_authority?: string | null
          state?: string | null
          status?: string | null
          updated_at?: string
          using_compact?: string | null
          verification_source?: string | null
          verification_status?: string | null
          verified_as_of?: string | null
          verified_by?: string | null
        }
        Update: {
          agency_id?: string
          certificate_type?: string | null
          created_at?: string
          document_reference?: string | null
          expiration_basis?: string | null
          expiration_date?: string | null
          external_license_id?: string
          external_provider_id?: string
          id?: string
          issue_date?: string | null
          last_import_run_id?: string | null
          license_number?: string | null
          registration?: string | null
          rx_authority?: string | null
          state?: string | null
          status?: string | null
          updated_at?: string
          using_compact?: string | null
          verification_source?: string | null
          verification_status?: string | null
          verified_as_of?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "external_licenses_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      external_provider_addresses: {
        Row: {
          address_city: string | null
          address_line_1: string | null
          address_line_2: string | null
          address_state: string | null
          address_type: string
          agency_id: string
          country: string | null
          created_at: string
          external_provider_id: string
          id: string
          last_import_run_id: string | null
          postal_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_city?: string | null
          address_line_1?: string | null
          address_line_2?: string | null
          address_state?: string | null
          address_type: string
          agency_id: string
          country?: string | null
          created_at?: string
          external_provider_id: string
          id?: string
          last_import_run_id?: string | null
          postal_code?: string | null
          updated_at?: string
        }
        Update: {
          address_city?: string | null
          address_line_1?: string | null
          address_line_2?: string | null
          address_state?: string | null
          address_type?: string
          agency_id?: string
          country?: string | null
          created_at?: string
          external_provider_id?: string
          id?: string
          last_import_run_id?: string | null
          postal_code?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "external_provider_addresses_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      external_providers: {
        Row: {
          agency_classification: string | null
          agency_id: string
          agency_reported_status: string | null
          agreement_inventory_status: string | null
          created_at: string
          credentials: string | null
          email: string | null
          employment_end_date: string | null
          employment_start_date: string | null
          external_provider_id: string
          first_name: string | null
          id: string
          languages: string[] | null
          last_import_run_id: string | null
          last_name: string | null
          license_inventory_status: string | null
          npi: string | null
          phone_number: string | null
          practice_restrictions: string | null
          preferred_name: string | null
          primary_specialty: string | null
          primary_taxonomy: string | null
          profession: string | null
          profile_id: string | null
          secondary_specialty: string | null
          secondary_taxonomy: string | null
          updated_at: string
          verified_as_of: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          agency_classification?: string | null
          agency_id: string
          agency_reported_status?: string | null
          agreement_inventory_status?: string | null
          created_at?: string
          credentials?: string | null
          email?: string | null
          employment_end_date?: string | null
          employment_start_date?: string | null
          external_provider_id: string
          first_name?: string | null
          id?: string
          languages?: string[] | null
          last_import_run_id?: string | null
          last_name?: string | null
          license_inventory_status?: string | null
          npi?: string | null
          phone_number?: string | null
          practice_restrictions?: string | null
          preferred_name?: string | null
          primary_specialty?: string | null
          primary_taxonomy?: string | null
          profession?: string | null
          profile_id?: string | null
          secondary_specialty?: string | null
          secondary_taxonomy?: string | null
          updated_at?: string
          verified_as_of?: string | null
          verified_by?: string | null
        }
        Update: {
          agency_classification?: string | null
          agency_id?: string
          agency_reported_status?: string | null
          agreement_inventory_status?: string | null
          created_at?: string
          credentials?: string | null
          email?: string | null
          employment_end_date?: string | null
          employment_start_date?: string | null
          external_provider_id?: string
          first_name?: string | null
          id?: string
          languages?: string[] | null
          last_import_run_id?: string | null
          last_name?: string | null
          license_inventory_status?: string | null
          npi?: string | null
          phone_number?: string | null
          practice_restrictions?: string | null
          preferred_name?: string | null
          primary_specialty?: string | null
          primary_taxonomy?: string | null
          profession?: string | null
          profile_id?: string | null
          secondary_specialty?: string | null
          secondary_taxonomy?: string | null
          updated_at?: string
          verified_as_of?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "external_providers_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "external_providers_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "external_providers_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "external_providers_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      hiring_candidates: {
        Row: {
          candidate_name: string
          candidates_provided_date: string | null
          covered_states: string[] | null
          created_at: string
          ds_request_date: string | null
          first_shift_date: string | null
          hiring_decision: string | null
          hiring_decision_date: string | null
          id: string
          interview_completed: boolean | null
          interview_date: string | null
          notes: string | null
          notion_page_id: string | null
          onboarding_start_date: string | null
          role: string | null
          slack_thread_url: string | null
          source: string | null
          source_context: Json | null
          stage: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          candidate_name: string
          candidates_provided_date?: string | null
          covered_states?: string[] | null
          created_at?: string
          ds_request_date?: string | null
          first_shift_date?: string | null
          hiring_decision?: string | null
          hiring_decision_date?: string | null
          id?: string
          interview_completed?: boolean | null
          interview_date?: string | null
          notes?: string | null
          notion_page_id?: string | null
          onboarding_start_date?: string | null
          role?: string | null
          slack_thread_url?: string | null
          source?: string | null
          source_context?: Json | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Update: {
          candidate_name?: string
          candidates_provided_date?: string | null
          covered_states?: string[] | null
          created_at?: string
          ds_request_date?: string | null
          first_shift_date?: string | null
          hiring_decision?: string | null
          hiring_decision_date?: string | null
          id?: string
          interview_completed?: boolean | null
          interview_date?: string | null
          notes?: string | null
          notion_page_id?: string | null
          onboarding_start_date?: string | null
          role?: string | null
          slack_thread_url?: string | null
          source?: string | null
          source_context?: Json | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      homebase_employees: {
        Row: {
          created_at: string
          email: string | null
          first_name: string | null
          homebase_id: number
          id: string
          last_name: string | null
          location_homebase_uuid: string | null
          match_confidence: string | null
          normalized_name: string | null
          profile_id: string | null
          synced_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          homebase_id: number
          id?: string
          last_name?: string | null
          location_homebase_uuid?: string | null
          match_confidence?: string | null
          normalized_name?: string | null
          profile_id?: string | null
          synced_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          homebase_id?: number
          id?: string
          last_name?: string | null
          location_homebase_uuid?: string | null
          match_confidence?: string | null
          normalized_name?: string | null
          profile_id?: string | null
          synced_at?: string | null
        }
        Relationships: []
      }
      homebase_locations: {
        Row: {
          address_1: string | null
          address_2: string | null
          city: string | null
          created_at: string
          homebase_uuid: string
          id: string
          name: string | null
          state: string | null
          synced_at: string | null
          time_zone: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address_1?: string | null
          address_2?: string | null
          city?: string | null
          created_at?: string
          homebase_uuid: string
          id?: string
          name?: string | null
          state?: string | null
          synced_at?: string | null
          time_zone?: string | null
          zip?: string | null
        }
        Update: {
          address_1?: string | null
          address_2?: string | null
          city?: string | null
          created_at?: string
          homebase_uuid?: string
          id?: string
          name?: string | null
          state?: string | null
          synced_at?: string | null
          time_zone?: string | null
          zip?: string | null
        }
        Relationships: []
      }
      homebase_rate_sync_state: {
        Row: {
          cron_token: string
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          cron_token?: string
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          cron_token?: string
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      homebase_shifts: {
        Row: {
          created_at: string
          department: string | null
          end_at: string | null
          homebase_employee_id: string | null
          homebase_id: number
          homebase_user_id: number | null
          id: string
          location_homebase_uuid: string | null
          published: boolean | null
          role: string | null
          scheduled: boolean | null
          scheduled_hours: number | null
          start_at: string | null
          synced_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department?: string | null
          end_at?: string | null
          homebase_employee_id?: string | null
          homebase_id: number
          homebase_user_id?: number | null
          id?: string
          location_homebase_uuid?: string | null
          published?: boolean | null
          role?: string | null
          scheduled?: boolean | null
          scheduled_hours?: number | null
          start_at?: string | null
          synced_at?: string | null
        }
        Update: {
          created_at?: string
          department?: string | null
          end_at?: string | null
          homebase_employee_id?: string | null
          homebase_id?: number
          homebase_user_id?: number | null
          id?: string
          location_homebase_uuid?: string | null
          published?: boolean | null
          role?: string | null
          scheduled?: boolean | null
          scheduled_hours?: number | null
          start_at?: string | null
          synced_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "homebase_shifts_homebase_employee_id_fkey"
            columns: ["homebase_employee_id"]
            isOneToOne: false
            referencedRelation: "homebase_employees"
            referencedColumns: ["id"]
          },
        ]
      }
      homebase_sync_runs: {
        Row: {
          created_at: string
          employees_matched: number | null
          employees_synced: number | null
          employees_unmatched: number | null
          error: string | null
          finished_at: string | null
          id: string
          locations_synced: number | null
          shifts_synced: number | null
          started_at: string
          status: string
          unmatched_sample: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          employees_matched?: number | null
          employees_synced?: number | null
          employees_unmatched?: number | null
          error?: string | null
          finished_at?: string | null
          id?: string
          locations_synced?: number | null
          shifts_synced?: number | null
          started_at?: string
          status?: string
          unmatched_sample?: Json | null
        }
        Update: {
          created_at?: string
          employees_matched?: number | null
          employees_synced?: number | null
          employees_unmatched?: number | null
          error?: string | null
          finished_at?: string | null
          id?: string
          locations_synced?: number | null
          shifts_synced?: number | null
          started_at?: string
          status?: string
          unmatched_sample?: Json | null
        }
        Relationships: []
      }
      internal_cron_tokens: {
        Row: {
          created_at: string
          name: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name: string
          token?: string
        }
        Update: {
          created_at?: string
          name?: string
          token?: string
        }
        Relationships: []
      }
      kb_articles: {
        Row: {
          category: string
          content: string | null
          content_type: string
          created_at: string
          created_by: string | null
          featured_order: number | null
          id: string
          is_featured: boolean | null
          last_reviewed_at: string | null
          last_reviewed_by: string | null
          notion_url: string | null
          owner_id: string | null
          owner_name: string | null
          published: boolean | null
          review_cycle_days: number | null
          slug: string | null
          summary: string | null
          tags: string[] | null
          title: string
          updated_at: string
          view_count: number | null
          visibility_roles: string[] | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          content?: string | null
          content_type?: string
          created_at?: string
          created_by?: string | null
          featured_order?: number | null
          id?: string
          is_featured?: boolean | null
          last_reviewed_at?: string | null
          last_reviewed_by?: string | null
          notion_url?: string | null
          owner_id?: string | null
          owner_name?: string | null
          published?: boolean | null
          review_cycle_days?: number | null
          slug?: string | null
          summary?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          view_count?: number | null
          visibility_roles?: string[] | null
        }
        Update: {
          category?: string
          content?: string | null
          content_type?: string
          created_at?: string
          created_by?: string | null
          featured_order?: number | null
          id?: string
          is_featured?: boolean | null
          last_reviewed_at?: string | null
          last_reviewed_by?: string | null
          notion_url?: string | null
          owner_id?: string | null
          owner_name?: string | null
          published?: boolean | null
          review_cycle_days?: number | null
          slug?: string | null
          summary?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          view_count?: number | null
          visibility_roles?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "kb_articles_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kb_articles_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kb_articles_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_categories: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          sort_order?: number | null
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          sort_order?: number | null
        }
        Relationships: []
      }
      license_optimization_snapshots: {
        Row: {
          active_license_count: number | null
          allocated_hours: number | null
          coverage_ratio: number | null
          created_at: string
          estimated_demand_hours: number | null
          id: string
          profile_id: string
          provider_hours_total: number | null
          quadrant: string | null
          sla_pct: number | null
          snapshot_date: string
          state_abbreviation: string
          unfilled_slots: number | null
          wasted_flag: boolean | null
        }
        ComputedFields: never
        Insert: {
          active_license_count?: number | null
          allocated_hours?: number | null
          coverage_ratio?: number | null
          created_at?: string
          estimated_demand_hours?: number | null
          id?: string
          profile_id: string
          provider_hours_total?: number | null
          quadrant?: string | null
          sla_pct?: number | null
          snapshot_date: string
          state_abbreviation: string
          unfilled_slots?: number | null
          wasted_flag?: boolean | null
        }
        Update: {
          active_license_count?: number | null
          allocated_hours?: number | null
          coverage_ratio?: number | null
          created_at?: string
          estimated_demand_hours?: number | null
          id?: string
          profile_id?: string
          provider_hours_total?: number | null
          quadrant?: string | null
          sla_pct?: number | null
          snapshot_date?: string
          state_abbreviation?: string
          unfilled_slots?: number | null
          wasted_flag?: boolean | null
        }
        Relationships: []
      }
      licensure_application_steps: {
        Row: {
          admin_notes: string | null
          application_id: string
          completed_at: string | null
          created_at: string
          description: string | null
          fee_amount: number | null
          fee_discrepancy: Json | null
          fee_receipt_uploaded_at: string | null
          fee_receipt_url: string | null
          id: string
          is_required: boolean
          provider_notes: string | null
          reimbursement_request_id: string | null
          reimbursement_status: string | null
          sort_order: number
          started_at: string | null
          status: Database["public"]["Enums"]["licensure_step_status"]
          submitted_date: string | null
          title: string
          updated_at: string
          uploaded_at: string | null
          uploaded_file_name: string | null
          uploaded_file_url: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          application_id: string
          completed_at?: string | null
          created_at?: string
          description?: string | null
          fee_amount?: number | null
          fee_discrepancy?: Json | null
          fee_receipt_uploaded_at?: string | null
          fee_receipt_url?: string | null
          id?: string
          is_required?: boolean
          provider_notes?: string | null
          reimbursement_request_id?: string | null
          reimbursement_status?: string | null
          sort_order?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["licensure_step_status"]
          submitted_date?: string | null
          title: string
          updated_at?: string
          uploaded_at?: string | null
          uploaded_file_name?: string | null
          uploaded_file_url?: string | null
        }
        Update: {
          admin_notes?: string | null
          application_id?: string
          completed_at?: string | null
          created_at?: string
          description?: string | null
          fee_amount?: number | null
          fee_discrepancy?: Json | null
          fee_receipt_uploaded_at?: string | null
          fee_receipt_url?: string | null
          id?: string
          is_required?: boolean
          provider_notes?: string | null
          reimbursement_request_id?: string | null
          reimbursement_status?: string | null
          sort_order?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["licensure_step_status"]
          submitted_date?: string | null
          title?: string
          updated_at?: string
          uploaded_at?: string | null
          uploaded_file_name?: string | null
          uploaded_file_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "licensure_application_steps_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "licensure_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licensure_application_steps_reimbursement_request_id_fkey"
            columns: ["reimbursement_request_id"]
            isOneToOne: false
            referencedRelation: "reimbursement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      licensure_applications: {
        Row: {
          admin_notes: string | null
          agreement_task_id: string | null
          approved_at: string | null
          ca_awareness_dismissed: boolean | null
          ca_requirement_type: string | null
          created_at: string
          designation_label: string
          designation_type: string
          id: string
          initiated_at: string
          initiated_by: string | null
          kb_article_id: string | null
          license_id: string | null
          notes: string | null
          provider_email: string | null
          provider_id: string
          provider_name: string
          started_at: string | null
          state_abbreviation: string
          state_name: string
          status: Database["public"]["Enums"]["licensure_application_status"]
          submitted_at: string | null
          template_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          agreement_task_id?: string | null
          approved_at?: string | null
          ca_awareness_dismissed?: boolean | null
          ca_requirement_type?: string | null
          created_at?: string
          designation_label?: string
          designation_type?: string
          id?: string
          initiated_at?: string
          initiated_by?: string | null
          kb_article_id?: string | null
          license_id?: string | null
          notes?: string | null
          provider_email?: string | null
          provider_id: string
          provider_name: string
          started_at?: string | null
          state_abbreviation: string
          state_name: string
          status?: Database["public"]["Enums"]["licensure_application_status"]
          submitted_at?: string | null
          template_id?: string | null
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          agreement_task_id?: string | null
          approved_at?: string | null
          ca_awareness_dismissed?: boolean | null
          ca_requirement_type?: string | null
          created_at?: string
          designation_label?: string
          designation_type?: string
          id?: string
          initiated_at?: string
          initiated_by?: string | null
          kb_article_id?: string | null
          license_id?: string | null
          notes?: string | null
          provider_email?: string | null
          provider_id?: string
          provider_name?: string
          started_at?: string | null
          state_abbreviation?: string
          state_name?: string
          status?: Database["public"]["Enums"]["licensure_application_status"]
          submitted_at?: string | null
          template_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "licensure_applications_agreement_task_id_fkey"
            columns: ["agreement_task_id"]
            isOneToOne: false
            referencedRelation: "agreement_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licensure_applications_kb_article_id_fkey"
            columns: ["kb_article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licensure_applications_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "provider_licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licensure_applications_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "state_licensure_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      matching_assignments: {
        Row: {
          assigned_hours: number | null
          assignment_type: string
          created_at: string
          id: string
          profile_id: string
          run_id: string
          state_abbreviation: string
        }
        ComputedFields: never
        Insert: {
          assigned_hours?: number | null
          assignment_type?: string
          created_at?: string
          id?: string
          profile_id: string
          run_id: string
          state_abbreviation: string
        }
        Update: {
          assigned_hours?: number | null
          assignment_type?: string
          created_at?: string
          id?: string
          profile_id?: string
          run_id?: string
          state_abbreviation?: string
        }
        Relationships: [
          {
            foreignKeyName: "matching_assignments_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "matching_engine_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      matching_engine_runs: {
        Row: {
          created_at: string
          created_by: string | null
          gap_hours: number | null
          id: string
          states_deactivated: string[] | null
          surplus_hours: number | null
          week_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          gap_hours?: number | null
          id?: string
          states_deactivated?: string[] | null
          surplus_hours?: number | null
          week_start: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          gap_hours?: number | null
          id?: string
          states_deactivated?: string[] | null
          surplus_hours?: number | null
          week_start?: string
        }
        Relationships: []
      }
      medallion_collab_agreements: {
        Row: {
          agreement_type: string | null
          document_id: string | null
          document_title: string | null
          end_date: string | null
          last_returned_at: string | null
          local_agreement_id: string | null
          local_match_notes: string | null
          medallion_agreement_id: string
          medallion_provider_id: string
          profile_id: string | null
          source_status: string | null
          start_date: string | null
          state: string | null
          supervisor_license_number: string | null
          supervisor_medallion_id: string | null
          supervisor_name: string | null
          supervisor_npi: string | null
          supervisor_profession: string | null
          supervisor_profile_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agreement_type?: string | null
          document_id?: string | null
          document_title?: string | null
          end_date?: string | null
          last_returned_at?: string | null
          local_agreement_id?: string | null
          local_match_notes?: string | null
          medallion_agreement_id: string
          medallion_provider_id: string
          profile_id?: string | null
          source_status?: string | null
          start_date?: string | null
          state?: string | null
          supervisor_license_number?: string | null
          supervisor_medallion_id?: string | null
          supervisor_name?: string | null
          supervisor_npi?: string | null
          supervisor_profession?: string | null
          supervisor_profile_id?: string | null
          updated_at?: string
        }
        Update: {
          agreement_type?: string | null
          document_id?: string | null
          document_title?: string | null
          end_date?: string | null
          last_returned_at?: string | null
          local_agreement_id?: string | null
          local_match_notes?: string | null
          medallion_agreement_id?: string
          medallion_provider_id?: string
          profile_id?: string | null
          source_status?: string | null
          start_date?: string | null
          state?: string | null
          supervisor_license_number?: string | null
          supervisor_medallion_id?: string | null
          supervisor_name?: string | null
          supervisor_npi?: string | null
          supervisor_profession?: string | null
          supervisor_profile_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "medallion_collab_agreements_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_collab_agreements_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_collab_agreements_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_collab_agreements_supervisor_profile_id_fkey"
            columns: ["supervisor_profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_collab_agreements_supervisor_profile_id_fkey"
            columns: ["supervisor_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_collab_agreements_supervisor_profile_id_fkey"
            columns: ["supervisor_profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      medallion_licenses: {
        Row: {
          certificate_type: string | null
          expiration_date: string | null
          issue_date: string | null
          last_returned_at: string | null
          license_number: string | null
          medallion_license_id: string
          medallion_modified: string | null
          medallion_provider_id: string | null
          profile_id: string | null
          rx_authority: string | null
          state: string
          status: string | null
          updated_at: string
          using_compact: boolean | null
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          certificate_type?: string | null
          expiration_date?: string | null
          issue_date?: string | null
          last_returned_at?: string | null
          license_number?: string | null
          medallion_license_id: string
          medallion_modified?: string | null
          medallion_provider_id?: string | null
          profile_id?: string | null
          rx_authority?: string | null
          state: string
          status?: string | null
          updated_at?: string
          using_compact?: boolean | null
          verified?: boolean | null
        }
        Update: {
          certificate_type?: string | null
          expiration_date?: string | null
          issue_date?: string | null
          last_returned_at?: string | null
          license_number?: string | null
          medallion_license_id?: string
          medallion_modified?: string | null
          medallion_provider_id?: string | null
          profile_id?: string | null
          rx_authority?: string | null
          state?: string
          status?: string | null
          updated_at?: string
          using_compact?: boolean | null
          verified?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "medallion_licenses_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_licenses_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_licenses_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      medallion_providers: {
        Row: {
          conflicts: NonNullable<Json>
          detail_state: string
          email: string | null
          first_name: string | null
          full_name: string | null
          has_collab_flag: boolean | null
          is_nlc_active: boolean | null
          is_prescribing: boolean | null
          languages: string[] | null
          last_name: string | null
          last_returned_at: string | null
          match_method: string
          match_notes: string | null
          medallion_employment_status: string | null
          medallion_employment_type: string | null
          medallion_id: string
          medallion_last_updated: string | null
          npi: string | null
          preferred_name: string | null
          primary_specialty: string | null
          primary_taxonomy: string | null
          profession: string | null
          profile_id: string | null
          secondary_specialty: string | null
          secondary_taxonomy: string | null
          start_date: string | null
          termination_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conflicts?: NonNullable<Json>
          detail_state?: string
          email?: string | null
          first_name?: string | null
          full_name?: string | null
          has_collab_flag?: boolean | null
          is_nlc_active?: boolean | null
          is_prescribing?: boolean | null
          languages?: string[] | null
          last_name?: string | null
          last_returned_at?: string | null
          match_method?: string
          match_notes?: string | null
          medallion_employment_status?: string | null
          medallion_employment_type?: string | null
          medallion_id: string
          medallion_last_updated?: string | null
          npi?: string | null
          preferred_name?: string | null
          primary_specialty?: string | null
          primary_taxonomy?: string | null
          profession?: string | null
          profile_id?: string | null
          secondary_specialty?: string | null
          secondary_taxonomy?: string | null
          start_date?: string | null
          termination_date?: string | null
          updated_at?: string
        }
        Update: {
          conflicts?: NonNullable<Json>
          detail_state?: string
          email?: string | null
          first_name?: string | null
          full_name?: string | null
          has_collab_flag?: boolean | null
          is_nlc_active?: boolean | null
          is_prescribing?: boolean | null
          languages?: string[] | null
          last_name?: string | null
          last_returned_at?: string | null
          match_method?: string
          match_notes?: string | null
          medallion_employment_status?: string | null
          medallion_employment_type?: string | null
          medallion_id?: string
          medallion_last_updated?: string | null
          npi?: string | null
          preferred_name?: string | null
          primary_specialty?: string | null
          primary_taxonomy?: string | null
          profession?: string | null
          profile_id?: string | null
          secondary_specialty?: string | null
          secondary_taxonomy?: string | null
          start_date?: string | null
          termination_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "medallion_providers_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_providers_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medallion_providers_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      medallion_sync_runs: {
        Row: {
          details: NonNullable<Json>
          entity: string
          error_message: string | null
          finished_at: string | null
          id: string
          medallion_provider_id: string | null
          mode: string
          rows_failed: number
          rows_returned: number
          rows_written: number
          scope: string
          started_at: string
          status: string
          trigger_source: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          details?: NonNullable<Json>
          entity: string
          error_message?: string | null
          finished_at?: string | null
          id?: string
          medallion_provider_id?: string | null
          mode?: string
          rows_failed?: number
          rows_returned?: number
          rows_written?: number
          scope?: string
          started_at?: string
          status?: string
          trigger_source?: string
          triggered_by?: string | null
        }
        Update: {
          details?: NonNullable<Json>
          entity?: string
          error_message?: string | null
          finished_at?: string | null
          id?: string
          medallion_provider_id?: string | null
          mode?: string
          rows_failed?: number
          rows_returned?: number
          rows_written?: number
          scope?: string
          started_at?: string
          status?: string
          trigger_source?: string
          triggered_by?: string | null
        }
        Relationships: []
      }
      meeting_attendees: {
        Row: {
          assigned_slot: string | null
          attendance_status: string | null
          chart_link: string | null
          confirmed_at: string | null
          created_at: string
          has_rsvped: boolean | null
          id: string
          meeting_id: string
          notes: string | null
          provider_email: string
          provider_id: string
          provider_name: string
          rsvp_at: string | null
          rsvp_slot: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_slot?: string | null
          attendance_status?: string | null
          chart_link?: string | null
          confirmed_at?: string | null
          created_at?: string
          has_rsvped?: boolean | null
          id?: string
          meeting_id: string
          notes?: string | null
          provider_email: string
          provider_id: string
          provider_name: string
          rsvp_at?: string | null
          rsvp_slot?: string | null
        }
        Update: {
          assigned_slot?: string | null
          attendance_status?: string | null
          chart_link?: string | null
          confirmed_at?: string | null
          created_at?: string
          has_rsvped?: boolean | null
          id?: string
          meeting_id?: string
          notes?: string | null
          provider_email?: string
          provider_id?: string
          provider_name?: string
          rsvp_at?: string | null
          rsvp_slot?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meeting_attendees_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meeting_notification_emails"
            referencedColumns: ["meeting_id"]
          },
          {
            foreignKeyName: "meeting_attendees_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "supervision_meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      metabase_raw_exports: {
        Row: {
          created_at: string
          id: string
          pulled_at: string
          pulled_date: string
          report_key: string
          row_count: number
          rows: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          pulled_at?: string
          pulled_date: string
          report_key: string
          row_count?: number
          rows: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          pulled_at?: string
          pulled_date?: string
          report_key?: string
          row_count?: number
          rows?: NonNullable<Json>
        }
        Relationships: []
      }
      milestone_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_name: string | null
          created_at: string
          details: Json | null
          id: string
          milestone_task_id: string | null
          provider_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_name?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          milestone_task_id?: string | null
          provider_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_name?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          milestone_task_id?: string | null
          provider_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "milestone_audit_log_milestone_task_id_fkey"
            columns: ["milestone_task_id"]
            isOneToOne: false
            referencedRelation: "milestone_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_audit_log_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_audit_log_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_audit_log_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      milestone_tasks: {
        Row: {
          assigned_to: string | null
          assigned_to_name: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          description: string | null
          due_date: string
          id: string
          milestone_date: string
          milestone_type: string
          milestone_year: number
          pod_id: string | null
          provider_email: string | null
          provider_id: string
          provider_name: string
          slack_template: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          assigned_to_name?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          description?: string | null
          due_date: string
          id?: string
          milestone_date: string
          milestone_type: string
          milestone_year: number
          pod_id?: string | null
          provider_email?: string | null
          provider_id: string
          provider_name: string
          slack_template?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          assigned_to_name?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          description?: string | null
          due_date?: string
          id?: string
          milestone_date?: string
          milestone_type?: string
          milestone_year?: number
          pod_id?: string | null
          provider_email?: string | null
          provider_id?: string
          provider_name?: string
          slack_template?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "milestone_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_tasks_pod_id_fkey"
            columns: ["pod_id"]
            isOneToOne: false
            referencedRelation: "pods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_tasks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_tasks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_tasks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      pcp_state_coverage: {
        Row: {
          coverage_pct: number | null
          id: string
          imported_at: string
          pcp_count: number | null
          report_date: string
          state_abbreviation: string
        }
        ComputedFields: never
        Insert: {
          coverage_pct?: number | null
          id?: string
          imported_at?: string
          pcp_count?: number | null
          report_date: string
          state_abbreviation: string
        }
        Update: {
          coverage_pct?: number | null
          id?: string
          imported_at?: string
          pcp_count?: number | null
          report_date?: string
          state_abbreviation?: string
        }
        Relationships: []
      }
      pods: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          pod_lead_email: string | null
          pod_lead_id: string | null
          pod_lead_name: string | null
          slack_channel: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          pod_lead_email?: string | null
          pod_lead_id?: string | null
          pod_lead_name?: string | null
          slack_channel?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          pod_lead_email?: string | null
          pod_lead_id?: string | null
          pod_lead_name?: string | null
          slack_channel?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pods_pod_lead_id_fkey"
            columns: ["pod_lead_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pods_pod_lead_id_fkey"
            columns: ["pod_lead_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pods_pod_lead_id_fkey"
            columns: ["pod_lead_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          activation_status: string | null
          address_city: string | null
          address_line_1: string | null
          address_line_2: string | null
          address_state: string | null
          admin_no_npi: boolean
          agency_id: string | null
          auto_renew_licenses: boolean | null
          avatar_url: string | null
          bio: string | null
          birthday: string | null
          board_certificates: string | null
          caqh_number: string | null
          chart_review_folder_url: string | null
          created_at: string
          credentials: string | null
          directory_visibility: string
          directory_visibility_reason: string | null
          email: string
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          employment_end_date: string | null
          employment_offer_date: string | null
          employment_start_date: string | null
          employment_status: string | null
          employment_type: string | null
          first_name: string | null
          full_name: string | null
          has_caqh_management: boolean | null
          has_collaborative_agreements: boolean | null
          id: string
          languages: string | null
          last_name: string | null
          manages_own_renewals: boolean | null
          medallion_id: string | null
          middle_name: string | null
          milestone_visibility: string | null
          min_patient_age: string | null
          notes: string | null
          npi_number: string | null
          offboarding_reason: string | null
          onboarding_completed: boolean | null
          onboarding_completed_at: string | null
          patient_age_preference: string | null
          personal_email: string | null
          phone_number: string | null
          pod_id: string | null
          pod_lead_id: string | null
          postal_code: string | null
          practice_restrictions: string | null
          preferred_name: string | null
          primary_specialty: string | null
          profession: string | null
          pronoun: string | null
          reimbursement_config: Json | null
          renewal_handling: string | null
          secondary_contact_email: string | null
          service_offerings: string | null
          services_offered: string | null
          slack_user_id: string | null
          start_date_on_network: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          activation_status?: string | null
          address_city?: string | null
          address_line_1?: string | null
          address_line_2?: string | null
          address_state?: string | null
          admin_no_npi?: boolean
          agency_id?: string | null
          auto_renew_licenses?: boolean | null
          avatar_url?: string | null
          bio?: string | null
          birthday?: string | null
          board_certificates?: string | null
          caqh_number?: string | null
          chart_review_folder_url?: string | null
          created_at?: string
          credentials?: string | null
          directory_visibility?: string
          directory_visibility_reason?: string | null
          email: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          employment_end_date?: string | null
          employment_offer_date?: string | null
          employment_start_date?: string | null
          employment_status?: string | null
          employment_type?: string | null
          first_name?: string | null
          full_name?: string | null
          has_caqh_management?: boolean | null
          has_collaborative_agreements?: boolean | null
          id?: string
          languages?: string | null
          last_name?: string | null
          manages_own_renewals?: boolean | null
          medallion_id?: string | null
          middle_name?: string | null
          milestone_visibility?: string | null
          min_patient_age?: string | null
          notes?: string | null
          npi_number?: string | null
          offboarding_reason?: string | null
          onboarding_completed?: boolean | null
          onboarding_completed_at?: string | null
          patient_age_preference?: string | null
          personal_email?: string | null
          phone_number?: string | null
          pod_id?: string | null
          pod_lead_id?: string | null
          postal_code?: string | null
          practice_restrictions?: string | null
          preferred_name?: string | null
          primary_specialty?: string | null
          profession?: string | null
          pronoun?: string | null
          reimbursement_config?: Json | null
          renewal_handling?: string | null
          secondary_contact_email?: string | null
          service_offerings?: string | null
          services_offered?: string | null
          slack_user_id?: string | null
          start_date_on_network?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          activation_status?: string | null
          address_city?: string | null
          address_line_1?: string | null
          address_line_2?: string | null
          address_state?: string | null
          admin_no_npi?: boolean
          agency_id?: string | null
          auto_renew_licenses?: boolean | null
          avatar_url?: string | null
          bio?: string | null
          birthday?: string | null
          board_certificates?: string | null
          caqh_number?: string | null
          chart_review_folder_url?: string | null
          created_at?: string
          credentials?: string | null
          directory_visibility?: string
          directory_visibility_reason?: string | null
          email?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          employment_end_date?: string | null
          employment_offer_date?: string | null
          employment_start_date?: string | null
          employment_status?: string | null
          employment_type?: string | null
          first_name?: string | null
          full_name?: string | null
          has_caqh_management?: boolean | null
          has_collaborative_agreements?: boolean | null
          id?: string
          languages?: string | null
          last_name?: string | null
          manages_own_renewals?: boolean | null
          medallion_id?: string | null
          middle_name?: string | null
          milestone_visibility?: string | null
          min_patient_age?: string | null
          notes?: string | null
          npi_number?: string | null
          offboarding_reason?: string | null
          onboarding_completed?: boolean | null
          onboarding_completed_at?: string | null
          patient_age_preference?: string | null
          personal_email?: string | null
          phone_number?: string | null
          pod_id?: string | null
          pod_lead_id?: string | null
          postal_code?: string | null
          practice_restrictions?: string | null
          preferred_name?: string | null
          primary_specialty?: string | null
          profession?: string | null
          pronoun?: string | null
          reimbursement_config?: Json | null
          renewal_handling?: string | null
          secondary_contact_email?: string | null
          service_offerings?: string | null
          services_offered?: string | null
          slack_user_id?: string | null
          start_date_on_network?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_pod_id_fkey"
            columns: ["pod_id"]
            isOneToOne: false
            referencedRelation: "pods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_pod_lead_id_fkey"
            columns: ["pod_lead_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_pod_lead_id_fkey"
            columns: ["pod_lead_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_pod_lead_id_fkey"
            columns: ["pod_lead_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_appointment_count: {
        Row: {
          appointment_count: number
          id: string
          imported_at: string
          provider_name_raw: string
          report_date: string
        }
        ComputedFields: never
        Insert: {
          appointment_count?: number
          id?: string
          imported_at?: string
          provider_name_raw: string
          report_date: string
        }
        Update: {
          appointment_count?: number
          id?: string
          imported_at?: string
          provider_name_raw?: string
          report_date?: string
        }
        Relationships: []
      }
      provider_cost_rates: {
        Row: {
          created_at: string
          created_by: string | null
          effective_from: string
          effective_to: string | null
          employment_type: string | null
          hourly_rate: number
          id: string
          notes: string | null
          profile_id: string | null
          provider_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          effective_from?: string
          effective_to?: string | null
          employment_type?: string | null
          hourly_rate: number
          id?: string
          notes?: string | null
          profile_id?: string | null
          provider_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          effective_from?: string
          effective_to?: string | null
          employment_type?: string | null
          hourly_rate?: number
          id?: string
          notes?: string | null
          profile_id?: string | null
          provider_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_cost_rates_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_cost_rates_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_cost_rates_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_license_applications: {
        Row: {
          application_submitted_date: string | null
          created_at: string
          expected_approval_date: string | null
          id: string
          notes: string | null
          profile_id: string
          state_abbreviation: string
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          application_submitted_date?: string | null
          created_at?: string
          expected_approval_date?: string | null
          id?: string
          notes?: string | null
          profile_id: string
          state_abbreviation: string
          status?: string | null
          updated_at?: string
        }
        Update: {
          application_submitted_date?: string | null
          created_at?: string
          expected_approval_date?: string | null
          id?: string
          notes?: string | null
          profile_id?: string
          state_abbreviation?: string
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_license_applications_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_license_applications_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_license_applications_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_licenses: {
        Row: {
          collab_agreement_id: string | null
          created_at: string
          expiration_date: string | null
          id: string
          issue_date: string | null
          license_number: string | null
          license_type: string | null
          notes: string | null
          profile_id: string | null
          provider_email: string | null
          requires_collab_agreement: boolean | null
          state_abbreviation: string
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          collab_agreement_id?: string | null
          created_at?: string
          expiration_date?: string | null
          id?: string
          issue_date?: string | null
          license_number?: string | null
          license_type?: string | null
          notes?: string | null
          profile_id?: string | null
          provider_email?: string | null
          requires_collab_agreement?: boolean | null
          state_abbreviation: string
          status?: string | null
          updated_at?: string
        }
        Update: {
          collab_agreement_id?: string | null
          created_at?: string
          expiration_date?: string | null
          id?: string
          issue_date?: string | null
          license_number?: string | null
          license_type?: string | null
          notes?: string | null
          profile_id?: string | null
          provider_email?: string | null
          requires_collab_agreement?: boolean | null
          state_abbreviation?: string
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_licenses_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_licenses_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_licenses_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_meeting_compliance: {
        Row: {
          attended: boolean | null
          attended_at: string | null
          created_at: string
          id: string
          meeting_id: string
          meeting_month: string
          provider_id: string
          required: boolean
          state_abbreviation: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attended?: boolean | null
          attended_at?: string | null
          created_at?: string
          id?: string
          meeting_id: string
          meeting_month: string
          provider_id: string
          required?: boolean
          state_abbreviation: string
          updated_at?: string
        }
        Update: {
          attended?: boolean | null
          attended_at?: string | null
          created_at?: string
          id?: string
          meeting_id?: string
          meeting_month?: string
          provider_id?: string
          required?: boolean
          state_abbreviation?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_meeting_compliance_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meeting_notification_emails"
            referencedColumns: ["meeting_id"]
          },
          {
            foreignKeyName: "provider_meeting_compliance_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "supervision_meetings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_meeting_compliance_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_meeting_compliance_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_meeting_compliance_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_name_mappings: {
        Row: {
          created_at: string
          homebase_name: string
          id: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          homebase_name: string
          id?: string
          profile_id: string
        }
        Update: {
          created_at?: string
          homebase_name?: string
          id?: string
          profile_id?: string
        }
        Relationships: []
      }
      provider_ops_info: {
        Row: {
          contractor_org: string | null
          created_at: string
          employment_type: string | null
          hourly_rate: number | null
          id: string
          profile_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contractor_org?: string | null
          created_at?: string
          employment_type?: string | null
          hourly_rate?: number | null
          id?: string
          profile_id: string
          updated_at?: string
        }
        Update: {
          contractor_org?: string | null
          created_at?: string
          employment_type?: string | null
          hourly_rate?: number | null
          id?: string
          profile_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      provider_requirement_verifications: {
        Row: {
          expiration_date: string | null
          id: string
          profile_id: string
          requirement_key: string
          state_abbreviation: string
          updated_at: string
          verified_attachment_name: string | null
          verified_attachment_path: string | null
          verified_by: string | null
          verified_link: string | null
          verified_on: string
          verified_source: string
        }
        ComputedFields: never
        Insert: {
          expiration_date?: string | null
          id?: string
          profile_id: string
          requirement_key: string
          state_abbreviation: string
          updated_at?: string
          verified_attachment_name?: string | null
          verified_attachment_path?: string | null
          verified_by?: string | null
          verified_link?: string | null
          verified_on: string
          verified_source: string
        }
        Update: {
          expiration_date?: string | null
          id?: string
          profile_id?: string
          requirement_key?: string
          state_abbreviation?: string
          updated_at?: string
          verified_attachment_name?: string | null
          verified_attachment_path?: string | null
          verified_by?: string | null
          verified_link?: string | null
          verified_on?: string
          verified_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_requirement_verifications_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_requirement_verifications_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_requirement_verifications_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_requirement_verifications_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_requirement_verifications_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_requirement_verifications_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_state_collab_decisions: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision: string
          decision_notes: string | null
          id: string
          profile_id: string
          state_abbreviation: string
          updated_at: string
          verified_attachment_name: string | null
          verified_attachment_path: string | null
          verified_link: string | null
          verified_on: string | null
          verified_source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision: string
          decision_notes?: string | null
          id?: string
          profile_id: string
          state_abbreviation: string
          updated_at?: string
          verified_attachment_name?: string | null
          verified_attachment_path?: string | null
          verified_link?: string | null
          verified_on?: string | null
          verified_source?: string | null
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision?: string
          decision_notes?: string | null
          id?: string
          profile_id?: string
          state_abbreviation?: string
          updated_at?: string
          verified_attachment_name?: string | null
          verified_attachment_path?: string | null
          verified_link?: string | null
          verified_on?: string | null
          verified_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_state_collab_decisions_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_state_collab_decisions_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_state_collab_decisions_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_state_collab_decisions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_state_collab_decisions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_state_collab_decisions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_state_status: {
        Row: {
          activation_effective_date: string | null
          activation_notes: string | null
          compliance_reason: string | null
          compliance_status: string | null
          created_at: string
          deactivation_effective_date: string | null
          ehr_activated_at: string | null
          ehr_activated_by: string | null
          ehr_activation_status: Database["public"]["Enums"]["ehr_activation_status"]
          ehr_deactivated_at: string | null
          ehr_deactivated_by: string | null
          id: string
          mismatch_type: Database["public"]["Enums"]["mismatch_type"] | null
          override_expires_at: string | null
          override_reason: string | null
          provider_id: string
          readiness_last_evaluated_at: string | null
          readiness_override: boolean | null
          readiness_reason: string | null
          readiness_status: Database["public"]["Enums"]["readiness_status"]
          state_abbreviation: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activation_effective_date?: string | null
          activation_notes?: string | null
          compliance_reason?: string | null
          compliance_status?: string | null
          created_at?: string
          deactivation_effective_date?: string | null
          ehr_activated_at?: string | null
          ehr_activated_by?: string | null
          ehr_activation_status?: Database["public"]["Enums"]["ehr_activation_status"]
          ehr_deactivated_at?: string | null
          ehr_deactivated_by?: string | null
          id?: string
          mismatch_type?: Database["public"]["Enums"]["mismatch_type"] | null
          override_expires_at?: string | null
          override_reason?: string | null
          provider_id: string
          readiness_last_evaluated_at?: string | null
          readiness_override?: boolean | null
          readiness_reason?: string | null
          readiness_status?: Database["public"]["Enums"]["readiness_status"]
          state_abbreviation: string
          updated_at?: string
        }
        Update: {
          activation_effective_date?: string | null
          activation_notes?: string | null
          compliance_reason?: string | null
          compliance_status?: string | null
          created_at?: string
          deactivation_effective_date?: string | null
          ehr_activated_at?: string | null
          ehr_activated_by?: string | null
          ehr_activation_status?: Database["public"]["Enums"]["ehr_activation_status"]
          ehr_deactivated_at?: string | null
          ehr_deactivated_by?: string | null
          id?: string
          mismatch_type?: Database["public"]["Enums"]["mismatch_type"] | null
          override_expires_at?: string | null
          override_reason?: string | null
          provider_id?: string
          readiness_last_evaluated_at?: string | null
          readiness_override?: boolean | null
          readiness_reason?: string | null
          readiness_status?: Database["public"]["Enums"]["readiness_status"]
          state_abbreviation?: string
          updated_at?: string
        }
        Relationships: []
      }
      provider_utilization: {
        Row: {
          avg_utilization_pct: number | null
          created_at: string
          id: string
          imported_at: string
          match_confidence: string | null
          profile_id: string | null
          provider_name: string
          source: string | null
          synced_at: string | null
          total_timeslots: number
          window_end: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          avg_utilization_pct?: number | null
          created_at?: string
          id?: string
          imported_at?: string
          match_confidence?: string | null
          profile_id?: string | null
          provider_name: string
          source?: string | null
          synced_at?: string | null
          total_timeslots: number
          window_end: string
          window_start: string
        }
        Update: {
          avg_utilization_pct?: number | null
          created_at?: string
          id?: string
          imported_at?: string
          match_confidence?: string | null
          profile_id?: string | null
          provider_name?: string
          source?: string | null
          synced_at?: string | null
          total_timeslots?: number
          window_end?: string
          window_start?: string
        }
        Relationships: []
      }
      provider_utilization_daily: {
        Row: {
          booked_timeslots: number | null
          created_at: string
          id: string
          imported_at: string
          provider_name: string
          source: string | null
          synced_at: string | null
          total_timeslots: number | null
          updated_at: string
          util_date: string
          utilization_pct: number | null
        }
        ComputedFields: never
        Insert: {
          booked_timeslots?: number | null
          created_at?: string
          id?: string
          imported_at?: string
          provider_name: string
          source?: string | null
          synced_at?: string | null
          total_timeslots?: number | null
          updated_at?: string
          util_date: string
          utilization_pct?: number | null
        }
        Update: {
          booked_timeslots?: number | null
          created_at?: string
          id?: string
          imported_at?: string
          provider_name?: string
          source?: string | null
          synced_at?: string | null
          total_timeslots?: number | null
          updated_at?: string
          util_date?: string
          utilization_pct?: number | null
        }
        Relationships: []
      }
      publish_status: {
        Row: {
          created_at: string
          ehr_posted_at: string | null
          ehr_posted_by: string | null
          homebase_posted_at: string | null
          homebase_posted_by: string | null
          id: string
          notes: string | null
          provider_id: string
          target_month: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ehr_posted_at?: string | null
          ehr_posted_by?: string | null
          homebase_posted_at?: string | null
          homebase_posted_by?: string | null
          id?: string
          notes?: string | null
          provider_id: string
          target_month: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          ehr_posted_at?: string | null
          ehr_posted_by?: string | null
          homebase_posted_at?: string | null
          homebase_posted_by?: string | null
          id?: string
          notes?: string | null
          provider_id?: string
          target_month?: string
          updated_at?: string
        }
        Relationships: []
      }
      reimbursement_requests: {
        Row: {
          admin_hours_spent: number | null
          admin_time_total: number | null
          application_fee_amount: number | null
          application_fee_receipt_url: string | null
          created_at: string
          description: string | null
          hourly_rate: number
          id: string
          license_application_id: string | null
          notes: string | null
          processed_at: string | null
          processed_by: string | null
          provider_id: string
          provider_name: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          state_abbreviation: string
          status: string
          submitted_at: string | null
          total_reimbursement: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_hours_spent?: number | null
          admin_time_total?: never
          application_fee_amount?: number | null
          application_fee_receipt_url?: string | null
          created_at?: string
          description?: string | null
          hourly_rate?: number
          id?: string
          license_application_id?: string | null
          notes?: string | null
          processed_at?: string | null
          processed_by?: string | null
          provider_id: string
          provider_name: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          state_abbreviation: string
          status?: string
          submitted_at?: string | null
          total_reimbursement?: never
          updated_at?: string
        }
        Update: {
          admin_hours_spent?: number | null
          admin_time_total?: never
          application_fee_amount?: number | null
          application_fee_receipt_url?: string | null
          created_at?: string
          description?: string | null
          hourly_rate?: number
          id?: string
          license_application_id?: string | null
          notes?: string | null
          processed_at?: string | null
          processed_by?: string | null
          provider_id?: string
          provider_name?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          state_abbreviation?: string
          status?: string
          submitted_at?: string | null
          total_reimbursement?: never
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reimbursement_requests_license_application_id_fkey"
            columns: ["license_application_id"]
            isOneToOne: false
            referencedRelation: "licensure_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reimbursement_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      schedule_reconciliation_overrides: {
        Row: {
          approved_shift_id: string | null
          created_at: string
          created_by: string | null
          date_key: string
          homebase_shift_id: string | null
          id: string
          issue_key: string
          issue_type: string
          note: string | null
          provider_id: string | null
          resolution: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_shift_id?: string | null
          created_at?: string
          created_by?: string | null
          date_key: string
          homebase_shift_id?: string | null
          id?: string
          issue_key: string
          issue_type: string
          note?: string | null
          provider_id?: string | null
          resolution: string
          updated_at?: string
        }
        Update: {
          approved_shift_id?: string | null
          created_at?: string
          created_by?: string | null
          date_key?: string
          homebase_shift_id?: string | null
          id?: string
          issue_key?: string
          issue_type?: string
          note?: string | null
          provider_id?: string | null
          resolution?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedule_reconciliation_overrides_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_reconciliation_overrides_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_reconciliation_overrides_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_reconciliation_overrides_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_reconciliation_overrides_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_reconciliation_overrides_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      sensitive_data_log: {
        Row: {
          action: string
          created_at: string
          detected_pattern: string | null
          entity_id: string | null
          entity_type: string
          field_name: string
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          detected_pattern?: string | null
          entity_id?: string | null
          entity_type?: string
          field_name: string
          id?: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          detected_pattern?: string | null
          entity_id?: string | null
          entity_type?: string
          field_name?: string
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      sla_attainment_aggregate: {
        Row: {
          avg_sla_pct: number
          id: string
          imported_at: string
          report_date: string
        }
        ComputedFields: never
        Insert: {
          avg_sla_pct: number
          id?: string
          imported_at?: string
          report_date: string
        }
        Update: {
          avg_sla_pct?: number
          id?: string
          imported_at?: string
          report_date?: string
        }
        Relationships: []
      }
      state_activation: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          state_abbreviation: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          state_abbreviation: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          state_abbreviation?: string
          updated_at?: string
        }
        Relationships: []
      }
      state_compliance_requirements: {
        Row: {
          ca_meeting_cadence: string | null
          ca_required: boolean | null
          collab_notes: string | null
          collab_requirement_type:
            | Database["public"]["Enums"]["collab_requirement_type"]
            | null
          created_at: string | null
          fpa_requirements_summary: string | null
          fpa_status: string | null
          id: string
          independent_practice_requirements: string | null
          knowledge_base_url: string | null
          last_reviewed_at: string | null
          licenses: string | null
          meeting_months: number[] | null
          nlc: boolean | null
          np_md_ratio: string | null
          np_md_ratio_limit: number | null
          np_prohibited: boolean | null
          review_cadence_days: number | null
          review_notes: string | null
          review_sources: string | null
          reviewed_by: string | null
          reviewed_by_name: string | null
          rxr_required: string | null
          state_abbreviation: string
          state_name: string
          steps_to_confirm_eligibility: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ca_meeting_cadence?: string | null
          ca_required?: boolean | null
          collab_notes?: string | null
          collab_requirement_type?:
            | Database["public"]["Enums"]["collab_requirement_type"]
            | null
          created_at?: string | null
          fpa_requirements_summary?: string | null
          fpa_status?: string | null
          id?: string
          independent_practice_requirements?: string | null
          knowledge_base_url?: string | null
          last_reviewed_at?: string | null
          licenses?: string | null
          meeting_months?: number[] | null
          nlc?: boolean | null
          np_md_ratio?: string | null
          np_md_ratio_limit?: number | null
          np_prohibited?: boolean | null
          review_cadence_days?: number | null
          review_notes?: string | null
          review_sources?: string | null
          reviewed_by?: string | null
          reviewed_by_name?: string | null
          rxr_required?: string | null
          state_abbreviation: string
          state_name: string
          steps_to_confirm_eligibility?: string | null
          updated_at?: string | null
        }
        Update: {
          ca_meeting_cadence?: string | null
          ca_required?: boolean | null
          collab_notes?: string | null
          collab_requirement_type?:
            | Database["public"]["Enums"]["collab_requirement_type"]
            | null
          created_at?: string | null
          fpa_requirements_summary?: string | null
          fpa_status?: string | null
          id?: string
          independent_practice_requirements?: string | null
          knowledge_base_url?: string | null
          last_reviewed_at?: string | null
          licenses?: string | null
          meeting_months?: number[] | null
          nlc?: boolean | null
          np_md_ratio?: string | null
          np_md_ratio_limit?: number | null
          np_prohibited?: boolean | null
          review_cadence_days?: number | null
          review_notes?: string | null
          review_sources?: string | null
          reviewed_by?: string | null
          reviewed_by_name?: string | null
          rxr_required?: string | null
          state_abbreviation?: string
          state_name?: string
          steps_to_confirm_eligibility?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      state_leftover_slots: {
        Row: {
          created_at: string
          id: string
          imported_at: string
          slot_date: string
          source: string | null
          state_abbreviation: string
          synced_at: string | null
          unfilled_slots: number
          window_type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          imported_at?: string
          slot_date: string
          source?: string | null
          state_abbreviation: string
          synced_at?: string | null
          unfilled_slots?: number
          window_type?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          imported_at?: string
          slot_date?: string
          source?: string | null
          state_abbreviation?: string
          synced_at?: string | null
          unfilled_slots?: number
          window_type?: string | null
        }
        Relationships: []
      }
      state_licensure_templates: {
        Row: {
          application_url: string | null
          created_at: string
          designation_label: string
          designation_type: string
          estimated_fee: number | null
          estimated_timeline: string | null
          id: string
          is_active: boolean
          kb_article_id: string | null
          notes: string | null
          required_documents: string[] | null
          sort_order: number
          state_abbreviation: string
          steps: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          application_url?: string | null
          created_at?: string
          designation_label?: string
          designation_type?: string
          estimated_fee?: number | null
          estimated_timeline?: string | null
          id?: string
          is_active?: boolean
          kb_article_id?: string | null
          notes?: string | null
          required_documents?: string[] | null
          sort_order?: number
          state_abbreviation: string
          steps?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          application_url?: string | null
          created_at?: string
          designation_label?: string
          designation_type?: string
          estimated_fee?: number | null
          estimated_timeline?: string | null
          id?: string
          is_active?: boolean
          kb_article_id?: string | null
          notes?: string | null
          required_documents?: string[] | null
          sort_order?: number
          state_abbreviation?: string
          steps?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "state_licensure_templates_kb_article_id_fkey"
            columns: ["kb_article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      state_sla_attainment: {
        Row: {
          created_at: string
          id: string
          imported_at: string
          sla_pct: number
          source: string | null
          state_abbreviation: string
          synced_at: string | null
          window_end: string | null
          window_label: string | null
          window_start: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          imported_at?: string
          sla_pct?: number
          source?: string | null
          state_abbreviation: string
          synced_at?: string | null
          window_end?: string | null
          window_label?: string | null
          window_start?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          imported_at?: string
          sla_pct?: number
          source?: string | null
          state_abbreviation?: string
          synced_at?: string | null
          window_end?: string | null
          window_label?: string | null
          window_start?: string | null
        }
        Relationships: []
      }
      supervision_meetings: {
        Row: {
          agreement_id: string
          completed_at: string | null
          created_at: string
          duration_minutes: number | null
          id: string
          is_company_wide: boolean | null
          location: string | null
          meeting_month: string | null
          meeting_type: string | null
          notes: string | null
          physician_id: string | null
          scheduled_date: string
          state_abbreviation: string | null
          state_name: string | null
          status: string | null
          time_slot: string | null
          video_link: string | null
        }
        ComputedFields: never
        Insert: {
          agreement_id: string
          completed_at?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          is_company_wide?: boolean | null
          location?: string | null
          meeting_month?: string | null
          meeting_type?: string | null
          notes?: string | null
          physician_id?: string | null
          scheduled_date: string
          state_abbreviation?: string | null
          state_name?: string | null
          status?: string | null
          time_slot?: string | null
          video_link?: string | null
        }
        Update: {
          agreement_id?: string
          completed_at?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          is_company_wide?: boolean | null
          location?: string | null
          meeting_month?: string | null
          meeting_type?: string | null
          notes?: string | null
          physician_id?: string | null
          scheduled_date?: string
          state_abbreviation?: string | null
          state_name?: string | null
          status?: string | null
          time_slot?: string | null
          video_link?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "supervision_meetings_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supervision_meetings_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supervision_meetings_physician_id_fkey"
            columns: ["physician_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supervision_meetings_physician_id_fkey"
            columns: ["physician_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supervision_meetings_physician_id_fkey"
            columns: ["physician_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
        ]
      }
      sync_runs: {
        Row: {
          created_at: string
          details: Json | null
          duration_ms: number | null
          error_message: string | null
          finished_at: string | null
          function_name: string
          id: string
          last_alerted_at: string | null
          rows_failed: number | null
          rows_processed: number | null
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: Json | null
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          function_name: string
          id?: string
          last_alerted_at?: string | null
          rows_failed?: number | null
          rows_processed?: number | null
          started_at?: string
          status?: string
        }
        Update: {
          created_at?: string
          details?: Json | null
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          function_name?: string
          id?: string
          last_alerted_at?: string | null
          rows_failed?: number | null
          rows_processed?: number | null
          started_at?: string
          status?: string
        }
        Relationships: []
      }
      system_config: {
        Row: {
          description: string | null
          id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          description?: string | null
          id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      task_documents: {
        Row: {
          agreement_id: string | null
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          mime_type: string | null
          task_id: string
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          agreement_id?: string | null
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          task_id: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          agreement_id?: string | null
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          task_id?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_documents_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "agreement_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_documents_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "collaborative_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_documents_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "agreement_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_linked_providers: {
        Row: {
          created_at: string
          id: string
          provider_id: string
          role_label: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          provider_id: string
          role_label?: string
          task_id: string
        }
        Update: {
          created_at?: string
          id?: string
          provider_id?: string
          role_label?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_linked_providers_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "agreement_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      telemedicine_availability: {
        Row: {
          availability_pct: number | null
          available_count: number | null
          id: string
          imported_at: string
          report_date: string
          state_abbreviation: string
        }
        ComputedFields: never
        Insert: {
          availability_pct?: number | null
          available_count?: number | null
          id?: string
          imported_at?: string
          report_date: string
          state_abbreviation: string
        }
        Update: {
          availability_pct?: number | null
          available_count?: number | null
          id?: string
          imported_at?: string
          report_date?: string
          state_abbreviation?: string
        }
        Relationships: []
      }
      transfer_activity_log: {
        Row: {
          activity_type: string
          actor_id: string | null
          actor_name: string | null
          actor_role: string | null
          created_at: string | null
          description: string
          id: string
          metadata: Json | null
          task_id: string | null
          transfer_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type: string
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string | null
          created_at?: string | null
          description: string
          id?: string
          metadata?: Json | null
          task_id?: string | null
          transfer_id: string
        }
        Update: {
          activity_type?: string
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string | null
          created_at?: string | null
          description?: string
          id?: string
          metadata?: Json | null
          task_id?: string | null
          transfer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transfer_activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "physician_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transfer_activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transfer_activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "provider_directory_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transfer_activity_log_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "agreement_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transfer_activity_log_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "agreement_transfers"
            referencedColumns: ["id"]
          },
        ]
      }
      transfer_provider_status: {
        Row: {
          blocked_reason: string | null
          blocked_until: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          escalated: boolean | null
          escalated_at: string | null
          id: string
          last_activity_at: string | null
          notes: string | null
          provider_email: string | null
          provider_id: string
          provider_name: string
          status: string
          transfer_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_reason?: string | null
          blocked_until?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          escalated?: boolean | null
          escalated_at?: string | null
          id?: string
          last_activity_at?: string | null
          notes?: string | null
          provider_email?: string | null
          provider_id: string
          provider_name: string
          status?: string
          transfer_id: string
          updated_at?: string
        }
        Update: {
          blocked_reason?: string | null
          blocked_until?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          escalated?: boolean | null
          escalated_at?: string | null
          id?: string
          last_activity_at?: string | null
          notes?: string | null
          provider_email?: string | null
          provider_id?: string
          provider_name?: string
          status?: string
          transfer_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "transfer_provider_status_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "agreement_transfers"
            referencedColumns: ["id"]
          },
        ]
      }
      transfer_task_templates: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_default: boolean | null
          name: string
          phase: string
          state_abbreviation: string | null
          tasks: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          phase: string
          state_abbreviation?: string | null
          tasks?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          phase?: string
          state_abbreviation?: string | null
          tasks?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      utilization_daily: {
        Row: {
          created_at: string
          id: string
          imported_at: string | null
          overall_pct: number | null
          source: string | null
          synced_at: string | null
          util_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          imported_at?: string | null
          overall_pct?: number | null
          source?: string | null
          synced_at?: string | null
          util_date: string
        }
        Update: {
          created_at?: string
          id?: string
          imported_at?: string | null
          overall_pct?: number | null
          source?: string | null
          synced_at?: string | null
          util_date?: string
        }
        Relationships: []
      }
      visit_cost_snapshots: {
        Row: {
          computed_at: string
          cost_per_hour: number | null
          cost_per_visit: number | null
          id: string
          snapshot_date: string
          state_abbreviation: string
          total_cost: number
          total_hours: number
          total_visits: number
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          cost_per_hour?: number | null
          cost_per_visit?: number | null
          id?: string
          snapshot_date: string
          state_abbreviation: string
          total_cost?: number
          total_hours?: number
          total_visits?: number
        }
        Update: {
          computed_at?: string
          cost_per_hour?: number | null
          cost_per_visit?: number | null
          id?: string
          snapshot_date?: string
          state_abbreviation?: string
          total_cost?: number
          total_hours?: number
          total_visits?: number
        }
        Relationships: []
      }
      workflow_message_templates: {
        Row: {
          body_template: string
          created_at: string
          created_by: string | null
          id: string
          is_default: boolean | null
          subject_template: string
          template_name: string
          updated_at: string
          workflow_type: string
        }
        ComputedFields: never
        Insert: {
          body_template: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_default?: boolean | null
          subject_template?: string
          template_name: string
          updated_at?: string
          workflow_type: string
        }
        Update: {
          body_template?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_default?: boolean | null
          subject_template?: string
          template_name?: string
          updated_at?: string
          workflow_type?: string
        }
        Relationships: []
      }
      workflow_overrides: {
        Row: {
          action: string
          blocking_reasons_at_override: Json | null
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          overridden_by: string | null
          overridden_by_name: string | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          action: string
          blocking_reasons_at_override?: Json | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          overridden_by?: string | null
          overridden_by_name?: string | null
          reason: string
        }
        Update: {
          action?: string
          blocking_reasons_at_override?: Json | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          overridden_by?: string | null
          overridden_by_name?: string | null
          reason?: string
        }
        Relationships: []
      }
    }
    Views: {
      agreement_summary: {
        Row: {
          active_provider_count: number | null
          ca_meeting_cadence: string | null
          ca_required: boolean | null
          chart_review_frequency: string | null
          chart_review_required: boolean | null
          created_at: string | null
          end_date: string | null
          fpa_status: string | null
          id: string | null
          meeting_cadence: string | null
          meeting_months: number[] | null
          next_meeting_date: string | null
          next_renewal_date: string | null
          pending_task_count: number | null
          physician_email: string | null
          physician_id: string | null
          physician_name: string | null
          provider_email: string | null
          provider_id: string | null
          provider_name: string | null
          start_date: string | null
          state_abbreviation: string | null
          state_name: string | null
          terminated_at: string | null
          termination_reason: string | null
          workflow_status:
            | Database["public"]["Enums"]["agreement_workflow_status"]
            | null
        }
        ComputedFields: never
        Relationships: []
      }
      meeting_notification_emails: {
        Row: {
          assigned_slot: string | null
          attendance_status: string | null
          has_rsvped: boolean | null
          is_company_wide: boolean | null
          meeting_id: string | null
          meeting_month: string | null
          provider_email: string | null
          provider_id: string | null
          provider_name: string | null
          rsvp_slot: string | null
          scheduled_date: string | null
          time_slot: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      physician_profiles: {
        Row: {
          active_agreements_count: number | null
          active_states: string[] | null
          avatar_url: string | null
          created_at: string | null
          credentials: string | null
          email: string | null
          employment_status: string | null
          full_name: string | null
          id: string | null
          npi_number: string | null
          phone_number: string | null
          primary_specialty: string | null
          supervised_providers_count: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          active_agreements_count?: never
          active_states?: never
          avatar_url?: string | null
          created_at?: string | null
          credentials?: string | null
          email?: string | null
          employment_status?: string | null
          full_name?: string | null
          id?: string | null
          npi_number?: string | null
          phone_number?: string | null
          primary_specialty?: string | null
          supervised_providers_count?: never
          user_id?: string | null
        }
        Update: {
          active_agreements_count?: never
          active_states?: never
          avatar_url?: string | null
          created_at?: string | null
          credentials?: string | null
          email?: string | null
          employment_status?: string | null
          full_name?: string | null
          id?: string | null
          npi_number?: string | null
          phone_number?: string | null
          primary_specialty?: string | null
          supervised_providers_count?: never
          user_id?: string | null
        }
        Relationships: []
      }
      provider_directory_public: {
        Row: {
          activation_status: string | null
          address_city: string | null
          address_line_1: string | null
          address_line_2: string | null
          address_state: string | null
          agency_id: string | null
          avatar_url: string | null
          bio: string | null
          birthday: string | null
          created_at: string | null
          credentials: string | null
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          employment_status: string | null
          employment_type: string | null
          first_name: string | null
          full_name: string | null
          id: string | null
          languages: string | null
          last_name: string | null
          manages_own_renewals: boolean | null
          min_patient_age: string | null
          npi_number: string | null
          onboarding_completed: boolean | null
          patient_age_preference: string | null
          personal_email: string | null
          phone_number: string | null
          pod_id: string | null
          postal_code: string | null
          preferred_name: string | null
          primary_specialty: string | null
          profession: string | null
          service_offerings: string | null
          services_offered: string | null
          start_date_on_network: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          activation_status?: string | null
          address_city?: never
          address_line_1?: never
          address_line_2?: never
          address_state?: never
          agency_id?: string | null
          avatar_url?: string | null
          bio?: string | null
          birthday?: never
          created_at?: string | null
          credentials?: string | null
          email?: string | null
          emergency_contact_name?: never
          emergency_contact_phone?: never
          employment_status?: string | null
          employment_type?: string | null
          first_name?: string | null
          full_name?: string | null
          id?: string | null
          languages?: string | null
          last_name?: string | null
          manages_own_renewals?: boolean | null
          min_patient_age?: string | null
          npi_number?: string | null
          onboarding_completed?: boolean | null
          patient_age_preference?: string | null
          personal_email?: never
          phone_number?: string | null
          pod_id?: string | null
          postal_code?: never
          preferred_name?: string | null
          primary_specialty?: string | null
          profession?: string | null
          service_offerings?: string | null
          services_offered?: string | null
          start_date_on_network?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          activation_status?: string | null
          address_city?: never
          address_line_1?: never
          address_line_2?: never
          address_state?: never
          agency_id?: string | null
          avatar_url?: string | null
          bio?: string | null
          birthday?: never
          created_at?: string | null
          credentials?: string | null
          email?: string | null
          emergency_contact_name?: never
          emergency_contact_phone?: never
          employment_status?: string | null
          employment_type?: string | null
          first_name?: string | null
          full_name?: string | null
          id?: string | null
          languages?: string | null
          last_name?: string | null
          manages_own_renewals?: boolean | null
          min_patient_age?: string | null
          npi_number?: string | null
          onboarding_completed?: boolean | null
          patient_age_preference?: string | null
          personal_email?: never
          phone_number?: string | null
          pod_id?: string | null
          postal_code?: never
          preferred_name?: string | null
          primary_specialty?: string | null
          profession?: string | null
          service_offerings?: string | null
          services_offered?: string | null
          start_date_on_network?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_pod_id_fkey"
            columns: ["pod_id"]
            isOneToOne: false
            referencedRelation: "pods"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_agreement_participant: {
        Args: { _agreement_id: string; _user_id: string }
        Returns: boolean
      }
      is_ops_staff: { Args: { _user_id: string }; Returns: boolean }
      is_own_profile: {
        Args: { _profile_id: string; _user_id: string }
        Returns: boolean
      }
      sync_vault_metabase_secret: {
        Args: { p_value: string }
        Returns: undefined
      }
      upsert_vault_secret: {
        Args: { p_description?: string; p_name: string; p_value: string }
        Returns: undefined
      }
    }
    Enums: {
      agreement_task_category:
        | "agreement_creation"
        | "signature"
        | "supervision_meeting"
        | "chart_review"
        | "renewal"
        | "termination"
        | "compliance"
        | "document"
        | "custom"
        | "all_hands_attestation"
        | "communication"
      agreement_task_status:
        | "pending"
        | "in_progress"
        | "completed"
        | "blocked"
        | "cancelled"
        | "waiting_on_signature"
        | "archived"
      agreement_workflow_status:
        | "draft"
        | "pending_signatures"
        | "awaiting_physician_signature"
        | "awaiting_provider_signatures"
        | "fully_executed"
        | "active"
        | "pending_renewal"
        | "termination_initiated"
        | "terminated"
        | "pending_setup"
        | "pending_verification"
        | "invalid"
        | "in_progress"
        | "cancelled"
        | "archived"
      app_role: "admin" | "provider" | "physician" | "pod_lead" | "scheduling"
      attestation_status: "pending" | "completed" | "overdue" | "excused"
      collab_requirement_type:
        | "never"
        | "always"
        | "conditional"
        | "md_only"
        | "ttp"
      ehr_activation_status:
        | "inactive"
        | "activation_requested"
        | "active"
        | "deactivation_requested"
        | "deactivated"
      licensure_application_status:
        | "not_started"
        | "in_progress"
        | "submitted"
        | "approved"
        | "blocked"
        | "withdrawn"
      licensure_step_status:
        | "not_started"
        | "in_progress"
        | "submitted"
        | "approved"
        | "skipped"
      mismatch_type:
        | "active_but_not_ready"
        | "ready_but_inactive"
        | "expired_license_but_active"
        | "expired_collab_but_active"
        | "none"
      notification_type:
        | "agreement_initiated"
        | "signature_requested"
        | "signature_reminder"
        | "agreement_executed"
        | "meeting_scheduled"
        | "termination_initiated"
        | "termination_complete"
        | "agreement_activated"
        | "agreement_invalidated"
        | "agreement_renewal_warning"
        | "agreement_terminated"
        | "transfer_initiated"
      readiness_status: "not_ready" | "ready" | "at_risk" | "blocked"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      agreement_task_category: [
        "agreement_creation",
        "signature",
        "supervision_meeting",
        "chart_review",
        "renewal",
        "termination",
        "compliance",
        "document",
        "custom",
        "all_hands_attestation",
        "communication",
      ],
      agreement_task_status: [
        "pending",
        "in_progress",
        "completed",
        "blocked",
        "cancelled",
        "waiting_on_signature",
        "archived",
      ],
      agreement_workflow_status: [
        "draft",
        "pending_signatures",
        "awaiting_physician_signature",
        "awaiting_provider_signatures",
        "fully_executed",
        "active",
        "pending_renewal",
        "termination_initiated",
        "terminated",
        "pending_setup",
        "pending_verification",
        "invalid",
        "in_progress",
        "cancelled",
        "archived",
      ],
      app_role: ["admin", "provider", "physician", "pod_lead", "scheduling"],
      attestation_status: ["pending", "completed", "overdue", "excused"],
      collab_requirement_type: [
        "never",
        "always",
        "conditional",
        "md_only",
        "ttp",
      ],
      ehr_activation_status: [
        "inactive",
        "activation_requested",
        "active",
        "deactivation_requested",
        "deactivated",
      ],
      licensure_application_status: [
        "not_started",
        "in_progress",
        "submitted",
        "approved",
        "blocked",
        "withdrawn",
      ],
      licensure_step_status: [
        "not_started",
        "in_progress",
        "submitted",
        "approved",
        "skipped",
      ],
      mismatch_type: [
        "active_but_not_ready",
        "ready_but_inactive",
        "expired_license_but_active",
        "expired_collab_but_active",
        "none",
      ],
      notification_type: [
        "agreement_initiated",
        "signature_requested",
        "signature_reminder",
        "agreement_executed",
        "meeting_scheduled",
        "termination_initiated",
        "termination_complete",
        "agreement_activated",
        "agreement_invalidated",
        "agreement_renewal_warning",
        "agreement_terminated",
        "transfer_initiated",
      ],
      readiness_status: ["not_ready", "ready", "at_risk", "blocked"],
    },
  },
} as const
