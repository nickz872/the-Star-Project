export type Focus = "advocacy" | "community" | "both";
export type Motion = "system" | "reduce";
type PrivateRow = {user_id:string;preferred_name:string|null;experience_focus:Focus;reduced_motion_preference:Motion;created_at:string;updated_at:string};
type ConsentRow = {id:string;user_id:string;policy_version:string;acknowledged_non_emergency:boolean;acknowledged_privacy_separation:boolean;accepted_at:string};
type CommunityRow = {user_id:string;handle:string|null;display_name:string|null;bio:string|null;is_public:boolean;created_at:string;updated_at:string};
type Table<Row,Insert,Update> = {Row:Row;Insert:Insert;Update:Update;Relationships:[]};
export type Database = {
  public: {
    Tables: {
      private_profiles: Table<PrivateRow, {user_id:string;preferred_name?:string|null;experience_focus:Focus;reduced_motion_preference?:Motion}, Partial<Pick<PrivateRow,"preferred_name"|"experience_focus"|"reduced_motion_preference">>>;
      consent_records: Table<ConsentRow, Pick<ConsentRow,"user_id"|"policy_version"|"acknowledged_non_emergency"|"acknowledged_privacy_separation">, Record<string,never>>;
      community_profiles: Table<CommunityRow, {user_id:string;handle?:string|null;display_name?:string|null;bio?:string|null;is_public?:boolean}, Partial<Pick<CommunityRow,"handle"|"display_name"|"bio"|"is_public">>>;
    };
    Views: Record<string, never>;
    Functions: {initialize_star_identity:{Args:{p_focus:Focus;p_policy_version:string;p_non_emergency:boolean;p_privacy_separation:boolean};Returns:undefined}};
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
