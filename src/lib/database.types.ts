export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          phone: string | null
          role: string
          avatar_url: string | null
          is_active: boolean
          gdpr_consent: boolean
          marketing_consent: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          phone?: string | null
          role?: string
          avatar_url?: string | null
          is_active?: boolean
          gdpr_consent?: boolean
          marketing_consent?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          phone?: string | null
          role?: string
          avatar_url?: string | null
          is_active?: boolean
          gdpr_consent?: boolean
          marketing_consent?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      properties: {
        Row: {
          id: string
          reference: string
          title: string
          description: string | null
          price: number | null
          currency: string
          business_type: string
          nature: string
          typology: string | null
          district: string
          municipality: string
          parish: string | null
          latitude: number | null
          longitude: number | null
          gross_area: number | null
          complementary_area: number | null
          bedrooms: number | null
          bathrooms: number | null
          parking_spaces: number | null
          construction_year: number | null
          construction_status: string | null
          energy_certificate: string | null
          equipment: string[] | null
          extras: string[] | null
          surrounding_area: string | null
          is_featured: boolean
          is_active: boolean
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          reference: string
          title: string
          description?: string | null
          price?: number | null
          currency?: string
          business_type: string
          nature: string
          typology?: string | null
          district: string
          municipality: string
          parish?: string | null
          latitude?: number | null
          longitude?: number | null
          gross_area?: number | null
          complementary_area?: number | null
          bedrooms?: number | null
          bathrooms?: number | null
          parking_spaces?: number | null
          construction_year?: number | null
          construction_status?: string | null
          energy_certificate?: string | null
          equipment?: string[] | null
          extras?: string[] | null
          surrounding_area?: string | null
          is_featured?: boolean
          is_active?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          reference?: string
          title?: string
          description?: string | null
          price?: number | null
          currency?: string
          business_type?: string
          nature?: string
          typology?: string | null
          district?: string
          municipality?: string
          parish?: string | null
          latitude?: number | null
          longitude?: number | null
          gross_area?: number | null
          complementary_area?: number | null
          bedrooms?: number | null
          bathrooms?: number | null
          parking_spaces?: number | null
          construction_year?: number | null
          construction_status?: string | null
          energy_certificate?: string | null
          equipment?: string[] | null
          extras?: string[] | null
          surrounding_area?: string | null
          is_featured?: boolean
          is_active?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      property_images: {
        Row: {
          id: string
          property_id: string
          url: string
          alt_text: string | null
          is_main: boolean
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          property_id: string
          url: string
          alt_text?: string | null
          is_main?: boolean
          sort_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          property_id?: string
          url?: string
          alt_text?: string | null
          is_main?: boolean
          sort_order?: number
          created_at?: string
        }
      }
      property_videos: {
        Row: {
          id: string
          property_id: string
          url: string
          title: string | null
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          property_id: string
          url: string
          title?: string | null
          sort_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          property_id?: string
          url?: string
          title?: string | null
          sort_order?: number
          created_at?: string
        }
      }
      favorites: {
        Row: {
          id: string
          user_id: string
          property_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          property_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          property_id?: string
          created_at?: string
        }
      }
      visits: {
        Row: {
          id: string
          user_id: string
          property_id: string
          scheduled_at: string
          message: string | null
          status: string
          assigned_to: string | null
          internal_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          property_id: string
          scheduled_at: string
          message?: string | null
          status?: string
          assigned_to?: string | null
          internal_notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          property_id?: string
          scheduled_at?: string
          message?: string | null
          status?: string
          assigned_to?: string | null
          internal_notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      leads: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          property_id: string | null
          message: string | null
          source: string
          status: string
          assigned_to: string | null
          tags: string[] | null
          custom_fields: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone?: string | null
          property_id?: string | null
          message?: string | null
          source?: string
          status?: string
          assigned_to?: string | null
          tags?: string[] | null
          custom_fields?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string | null
          property_id?: string | null
          message?: string | null
          source?: string
          status?: string
          assigned_to?: string | null
          tags?: string[] | null
          custom_fields?: Json
          created_at?: string
          updated_at?: string
        }
      }
      crm_notes: {
        Row: {
          id: string
          lead_id: string
          user_id: string
          note: string
          is_internal: boolean
          created_at: string
        }
        Insert: {
          id?: string
          lead_id: string
          user_id: string
          note: string
          is_internal?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          lead_id?: string
          user_id?: string
          note?: string
          is_internal?: boolean
          created_at?: string
        }
      }
      audit_logs: {
        Row: {
          id: string
          user_id: string | null
          action: string
          table_name: string | null
          record_id: string | null
          old_values: Json | null
          new_values: Json | null
          ip_address: unknown | null
          user_agent: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          action: string
          table_name?: string | null
          record_id?: string | null
          old_values?: Json | null
          new_values?: Json | null
          ip_address?: unknown | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          action?: string
          table_name?: string | null
          record_id?: string | null
          old_values?: Json | null
          new_values?: Json | null
          ip_address?: unknown | null
          user_agent?: string | null
          created_at?: string
        }
      }
      user_sessions: {
        Row: {
          id: string
          user_id: string
          session_token: string
          ip_address: unknown | null
          user_agent: string | null
          expires_at: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          session_token: string
          ip_address?: unknown | null
          user_agent?: string | null
          expires_at: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          session_token?: string
          ip_address?: unknown | null
          user_agent?: string | null
          expires_at?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}