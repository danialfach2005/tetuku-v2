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
      clicks: {
        Row: {
          id: string
          created_at: string
          product_id: string
          tracking_id: string
          ip_hash: string
          user_agent: string
          is_fraud: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          product_id: string
          tracking_id: string
          ip_hash: string
          user_agent: string
          is_fraud?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          product_id?: string
          tracking_id?: string
          ip_hash?: string
          user_agent?: string
          is_fraud?: boolean
        }
        Relationships: any[]
      }
      conversions: {
        Row: {
          id: string
          created_at: string
          click_id: string
          revenue: number
          status: string
        }
        Insert: {
          id?: string
          created_at?: string
          click_id: string
          revenue: number
          status?: string
        }
        Update: {
          id?: string
          created_at?: string
          click_id?: string
          revenue?: number
          status?: string
        }
        Relationships: any[]
      }
      products: {
        Row: {
          id: string
          created_at: string
          name: string
          marketplace: string
          base_url: string
          estimated_commission: number
          popularity: number
        }
        Insert: {
          id?: string
          created_at?: string
          name: string
          marketplace: string
          base_url: string
          estimated_commission: number
          popularity?: number
        }
        Update: {
          id?: string
          created_at?: string
          name?: string
          marketplace?: string
          base_url?: string
          estimated_commission?: number
          popularity?: number
        }
        Relationships: any[]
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
