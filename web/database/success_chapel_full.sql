--
-- PostgreSQL database dump
--

\restrict OsvQzckhoKBlZPeUd73cxYIlEcwdjrLa901RreBJz2Wa7oBd9PZ3gz03LkcdjSN

-- Dumped from database version 16.16
-- Dumped by pg_dump version 16.16

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.users_sessions DROP CONSTRAINT IF EXISTS users_sessions_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.testimonies_locales DROP CONSTRAINT IF EXISTS testimonies_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.sermons_topics DROP CONSTRAINT IF EXISTS sermons_topics_parent_fk;
ALTER TABLE IF EXISTS ONLY public.sermons DROP CONSTRAINT IF EXISTS sermons_thumbnail_banner_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.sermons DROP CONSTRAINT IF EXISTS sermons_notes_pdf_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.sermons_locales DROP CONSTRAINT IF EXISTS sermons_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.search_rels DROP CONSTRAINT IF EXISTS search_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public.search_rels DROP CONSTRAINT IF EXISTS search_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public.search DROP CONSTRAINT IF EXISTS search_meta_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.search_locales DROP CONSTRAINT IF EXISTS search_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.search_categories DROP CONSTRAINT IF EXISTS search_categories_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.redirects_rels DROP CONSTRAINT IF EXISTS redirects_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public.redirects_rels DROP CONSTRAINT IF EXISTS redirects_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public.redirects_rels DROP CONSTRAINT IF EXISTS redirects_rels_pages_fk;
ALTER TABLE IF EXISTS ONLY public.radio_settings_program_schedule DROP CONSTRAINT IF EXISTS radio_settings_program_schedule_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.radio_settings_program_schedule_locales DROP CONSTRAINT IF EXISTS radio_settings_program_schedule_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.radio_settings_locales DROP CONSTRAINT IF EXISTS radio_settings_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.prayer_requests DROP CONSTRAINT IF EXISTS prayer_requests_branch_id_church_branches_id_fk;
ALTER TABLE IF EXISTS ONLY public.posts_rels DROP CONSTRAINT IF EXISTS posts_rels_users_fk;
ALTER TABLE IF EXISTS ONLY public.posts_rels DROP CONSTRAINT IF EXISTS posts_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public.posts_rels DROP CONSTRAINT IF EXISTS posts_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public.posts_rels DROP CONSTRAINT IF EXISTS posts_rels_categories_fk;
ALTER TABLE IF EXISTS ONLY public.posts_populated_authors DROP CONSTRAINT IF EXISTS posts_populated_authors_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.posts_locales DROP CONSTRAINT IF EXISTS posts_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.posts_locales DROP CONSTRAINT IF EXISTS posts_locales_meta_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.posts DROP CONSTRAINT IF EXISTS posts_hero_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.payload_preferences_rels DROP CONSTRAINT IF EXISTS payload_preferences_rels_users_fk;
ALTER TABLE IF EXISTS ONLY public.payload_preferences_rels DROP CONSTRAINT IF EXISTS payload_preferences_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_users_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_testimonies_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_sermons_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_search_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_redirects_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_prayer_requests_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_payload_folders_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_pages_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_ministries_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_media_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_giving_records_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_forms_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_form_submissions_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_events_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_church_branches_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_categories_fk;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_announcements_fk;
ALTER TABLE IF EXISTS ONLY public.payload_jobs_log DROP CONSTRAINT IF EXISTS payload_jobs_log_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.payload_folders_folder_type DROP CONSTRAINT IF EXISTS payload_folders_folder_type_parent_fk;
ALTER TABLE IF EXISTS ONLY public.payload_folders DROP CONSTRAINT IF EXISTS payload_folders_folder_id_payload_folders_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_rels DROP CONSTRAINT IF EXISTS pages_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public.pages_rels DROP CONSTRAINT IF EXISTS pages_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public.pages_rels DROP CONSTRAINT IF EXISTS pages_rels_pages_fk;
ALTER TABLE IF EXISTS ONLY public.pages_rels DROP CONSTRAINT IF EXISTS pages_rels_categories_fk;
ALTER TABLE IF EXISTS ONLY public.pages_locales DROP CONSTRAINT IF EXISTS pages_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_locales DROP CONSTRAINT IF EXISTS pages_locales_meta_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages DROP CONSTRAINT IF EXISTS pages_hero_media_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_hero_links DROP CONSTRAINT IF EXISTS pages_hero_links_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_media_block DROP CONSTRAINT IF EXISTS pages_blocks_media_block_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_media_block DROP CONSTRAINT IF EXISTS pages_blocks_media_block_media_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_form_block DROP CONSTRAINT IF EXISTS pages_blocks_form_block_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_form_block DROP CONSTRAINT IF EXISTS pages_blocks_form_block_form_id_forms_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_cta DROP CONSTRAINT IF EXISTS pages_blocks_cta_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_cta_links DROP CONSTRAINT IF EXISTS pages_blocks_cta_links_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_content DROP CONSTRAINT IF EXISTS pages_blocks_content_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_content_columns DROP CONSTRAINT IF EXISTS pages_blocks_content_columns_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_archive DROP CONSTRAINT IF EXISTS pages_blocks_archive_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.ministries_locales DROP CONSTRAINT IF EXISTS ministries_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.ministries DROP CONSTRAINT IF EXISTS ministries_cover_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.media DROP CONSTRAINT IF EXISTS media_folder_id_payload_folders_id_fk;
ALTER TABLE IF EXISTS ONLY public.header_rels DROP CONSTRAINT IF EXISTS header_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public.header_rels DROP CONSTRAINT IF EXISTS header_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public.header_rels DROP CONSTRAINT IF EXISTS header_rels_pages_fk;
ALTER TABLE IF EXISTS ONLY public.header_nav_items DROP CONSTRAINT IF EXISTS header_nav_items_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_locales DROP CONSTRAINT IF EXISTS forms_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_emails DROP CONSTRAINT IF EXISTS forms_emails_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_emails_locales DROP CONSTRAINT IF EXISTS forms_emails_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_textarea DROP CONSTRAINT IF EXISTS forms_blocks_textarea_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_textarea_locales DROP CONSTRAINT IF EXISTS forms_blocks_textarea_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_text DROP CONSTRAINT IF EXISTS forms_blocks_text_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_text_locales DROP CONSTRAINT IF EXISTS forms_blocks_text_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_state DROP CONSTRAINT IF EXISTS forms_blocks_state_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_state_locales DROP CONSTRAINT IF EXISTS forms_blocks_state_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_select DROP CONSTRAINT IF EXISTS forms_blocks_select_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_select_options DROP CONSTRAINT IF EXISTS forms_blocks_select_options_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_select_options_locales DROP CONSTRAINT IF EXISTS forms_blocks_select_options_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_select_locales DROP CONSTRAINT IF EXISTS forms_blocks_select_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_number DROP CONSTRAINT IF EXISTS forms_blocks_number_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_number_locales DROP CONSTRAINT IF EXISTS forms_blocks_number_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_message DROP CONSTRAINT IF EXISTS forms_blocks_message_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_message_locales DROP CONSTRAINT IF EXISTS forms_blocks_message_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_email DROP CONSTRAINT IF EXISTS forms_blocks_email_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_email_locales DROP CONSTRAINT IF EXISTS forms_blocks_email_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_country DROP CONSTRAINT IF EXISTS forms_blocks_country_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_country_locales DROP CONSTRAINT IF EXISTS forms_blocks_country_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_checkbox DROP CONSTRAINT IF EXISTS forms_blocks_checkbox_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_checkbox_locales DROP CONSTRAINT IF EXISTS forms_blocks_checkbox_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.form_submissions_submission_data DROP CONSTRAINT IF EXISTS form_submissions_submission_data_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.form_submissions DROP CONSTRAINT IF EXISTS form_submissions_form_id_forms_id_fk;
ALTER TABLE IF EXISTS ONLY public.footer_rels DROP CONSTRAINT IF EXISTS footer_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public.footer_rels DROP CONSTRAINT IF EXISTS footer_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public.footer_rels DROP CONSTRAINT IF EXISTS footer_rels_pages_fk;
ALTER TABLE IF EXISTS ONLY public.footer_nav_items DROP CONSTRAINT IF EXISTS footer_nav_items_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.events_locales DROP CONSTRAINT IF EXISTS events_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.events DROP CONSTRAINT IF EXISTS events_cover_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.events DROP CONSTRAINT IF EXISTS events_branch_id_church_branches_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_statement_of_faith DROP CONSTRAINT IF EXISTS church_settings_statement_of_faith_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_statement_of_faith_locales DROP CONSTRAINT IF EXISTS church_settings_statement_of_faith_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_pillars_of_faith DROP CONSTRAINT IF EXISTS church_settings_pillars_of_faith_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_pillars_of_faith_locales DROP CONSTRAINT IF EXISTS church_settings_pillars_of_faith_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings DROP CONSTRAINT IF EXISTS church_settings_pastor_welcome_pastor_photo_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_ministry_objectives DROP CONSTRAINT IF EXISTS church_settings_ministry_objectives_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_ministry_objectives_locales DROP CONSTRAINT IF EXISTS church_settings_ministry_objectives_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_locales DROP CONSTRAINT IF EXISTS church_settings_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_giving_projects DROP CONSTRAINT IF EXISTS church_settings_giving_projects_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_settings_giving_projects_locales DROP CONSTRAINT IF EXISTS church_settings_giving_projects_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_branches_service_times DROP CONSTRAINT IF EXISTS church_branches_service_times_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_branches_service_times_locales DROP CONSTRAINT IF EXISTS church_branches_service_times_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_branches_locales DROP CONSTRAINT IF EXISTS church_branches_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.church_branches DROP CONSTRAINT IF EXISTS church_branches_hero_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public.categories DROP CONSTRAINT IF EXISTS categories_parent_id_categories_id_fk;
ALTER TABLE IF EXISTS ONLY public.categories_breadcrumbs DROP CONSTRAINT IF EXISTS categories_breadcrumbs_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.categories_breadcrumbs DROP CONSTRAINT IF EXISTS categories_breadcrumbs_doc_id_categories_id_fk;
ALTER TABLE IF EXISTS ONLY public.announcements_locales DROP CONSTRAINT IF EXISTS announcements_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public.announcements DROP CONSTRAINT IF EXISTS announcements_branch_id_church_branches_id_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v_version_populated_authors DROP CONSTRAINT IF EXISTS _posts_v_version_populated_authors_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v DROP CONSTRAINT IF EXISTS _posts_v_version_hero_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v_rels DROP CONSTRAINT IF EXISTS _posts_v_rels_users_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v_rels DROP CONSTRAINT IF EXISTS _posts_v_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v_rels DROP CONSTRAINT IF EXISTS _posts_v_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v_rels DROP CONSTRAINT IF EXISTS _posts_v_rels_categories_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v DROP CONSTRAINT IF EXISTS _posts_v_parent_id_posts_id_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v_locales DROP CONSTRAINT IF EXISTS _posts_v_locales_version_meta_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public._posts_v_locales DROP CONSTRAINT IF EXISTS _posts_v_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v DROP CONSTRAINT IF EXISTS _pages_v_version_hero_media_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_version_hero_links DROP CONSTRAINT IF EXISTS _pages_v_version_hero_links_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_rels DROP CONSTRAINT IF EXISTS _pages_v_rels_posts_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_rels DROP CONSTRAINT IF EXISTS _pages_v_rels_parent_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_rels DROP CONSTRAINT IF EXISTS _pages_v_rels_pages_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_rels DROP CONSTRAINT IF EXISTS _pages_v_rels_categories_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v DROP CONSTRAINT IF EXISTS _pages_v_parent_id_pages_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_locales DROP CONSTRAINT IF EXISTS _pages_v_locales_version_meta_image_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_locales DROP CONSTRAINT IF EXISTS _pages_v_locales_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_media_block DROP CONSTRAINT IF EXISTS _pages_v_blocks_media_block_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_media_block DROP CONSTRAINT IF EXISTS _pages_v_blocks_media_block_media_id_media_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_form_block DROP CONSTRAINT IF EXISTS _pages_v_blocks_form_block_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_form_block DROP CONSTRAINT IF EXISTS _pages_v_blocks_form_block_form_id_forms_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_cta DROP CONSTRAINT IF EXISTS _pages_v_blocks_cta_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_cta_links DROP CONSTRAINT IF EXISTS _pages_v_blocks_cta_links_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_content DROP CONSTRAINT IF EXISTS _pages_v_blocks_content_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_content_columns DROP CONSTRAINT IF EXISTS _pages_v_blocks_content_columns_parent_id_fk;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_archive DROP CONSTRAINT IF EXISTS _pages_v_blocks_archive_parent_id_fk;
DROP INDEX IF EXISTS public.users_updated_at_idx;
DROP INDEX IF EXISTS public.users_sessions_parent_id_idx;
DROP INDEX IF EXISTS public.users_sessions_order_idx;
DROP INDEX IF EXISTS public.users_email_idx;
DROP INDEX IF EXISTS public.users_created_at_idx;
DROP INDEX IF EXISTS public.testimonies_updated_at_idx;
DROP INDEX IF EXISTS public.testimonies_locales_parent_id_idx;
DROP INDEX IF EXISTS public.testimonies_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.testimonies_created_at_idx;
DROP INDEX IF EXISTS public.sermons_youtube_video_id_idx;
DROP INDEX IF EXISTS public.sermons_updated_at_idx;
DROP INDEX IF EXISTS public.sermons_topics_parent_idx;
DROP INDEX IF EXISTS public.sermons_topics_order_idx;
DROP INDEX IF EXISTS public.sermons_thumbnail_banner_idx;
DROP INDEX IF EXISTS public.sermons_slug_idx;
DROP INDEX IF EXISTS public.sermons_preached_date_idx;
DROP INDEX IF EXISTS public.sermons_notes_pdf_idx;
DROP INDEX IF EXISTS public.sermons_locales_parent_id_idx;
DROP INDEX IF EXISTS public.sermons_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.sermons_created_at_idx;
DROP INDEX IF EXISTS public.search_updated_at_idx;
DROP INDEX IF EXISTS public.search_slug_idx;
DROP INDEX IF EXISTS public.search_rels_posts_id_idx;
DROP INDEX IF EXISTS public.search_rels_path_idx;
DROP INDEX IF EXISTS public.search_rels_parent_idx;
DROP INDEX IF EXISTS public.search_rels_order_idx;
DROP INDEX IF EXISTS public.search_meta_meta_image_idx;
DROP INDEX IF EXISTS public.search_locales_parent_id_idx;
DROP INDEX IF EXISTS public.search_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.search_created_at_idx;
DROP INDEX IF EXISTS public.search_categories_parent_id_idx;
DROP INDEX IF EXISTS public.search_categories_order_idx;
DROP INDEX IF EXISTS public.redirects_updated_at_idx;
DROP INDEX IF EXISTS public.redirects_rels_posts_id_idx;
DROP INDEX IF EXISTS public.redirects_rels_path_idx;
DROP INDEX IF EXISTS public.redirects_rels_parent_idx;
DROP INDEX IF EXISTS public.redirects_rels_pages_id_idx;
DROP INDEX IF EXISTS public.redirects_rels_order_idx;
DROP INDEX IF EXISTS public.redirects_from_idx;
DROP INDEX IF EXISTS public.redirects_created_at_idx;
DROP INDEX IF EXISTS public.radio_settings_program_schedule_parent_id_idx;
DROP INDEX IF EXISTS public.radio_settings_program_schedule_order_idx;
DROP INDEX IF EXISTS public.radio_settings_program_schedule_locales_parent_id_idx;
DROP INDEX IF EXISTS public.radio_settings_program_schedule_locales_locale_parent_id_uni;
DROP INDEX IF EXISTS public.radio_settings_locales_parent_id_idx;
DROP INDEX IF EXISTS public.radio_settings_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.prayer_requests_updated_at_idx;
DROP INDEX IF EXISTS public.prayer_requests_created_at_idx;
DROP INDEX IF EXISTS public.prayer_requests_branch_idx;
DROP INDEX IF EXISTS public.posts_updated_at_idx;
DROP INDEX IF EXISTS public.posts_slug_idx;
DROP INDEX IF EXISTS public.posts_rels_users_id_idx;
DROP INDEX IF EXISTS public.posts_rels_posts_id_idx;
DROP INDEX IF EXISTS public.posts_rels_path_idx;
DROP INDEX IF EXISTS public.posts_rels_parent_idx;
DROP INDEX IF EXISTS public.posts_rels_order_idx;
DROP INDEX IF EXISTS public.posts_rels_categories_id_idx;
DROP INDEX IF EXISTS public.posts_populated_authors_parent_id_idx;
DROP INDEX IF EXISTS public.posts_populated_authors_order_idx;
DROP INDEX IF EXISTS public.posts_meta_meta_image_idx;
DROP INDEX IF EXISTS public.posts_locales_parent_id_idx;
DROP INDEX IF EXISTS public.posts_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.posts_hero_image_idx;
DROP INDEX IF EXISTS public.posts_created_at_idx;
DROP INDEX IF EXISTS public.posts__status_idx;
DROP INDEX IF EXISTS public.payload_preferences_updated_at_idx;
DROP INDEX IF EXISTS public.payload_preferences_rels_users_id_idx;
DROP INDEX IF EXISTS public.payload_preferences_rels_path_idx;
DROP INDEX IF EXISTS public.payload_preferences_rels_parent_idx;
DROP INDEX IF EXISTS public.payload_preferences_rels_order_idx;
DROP INDEX IF EXISTS public.payload_preferences_key_idx;
DROP INDEX IF EXISTS public.payload_preferences_created_at_idx;
DROP INDEX IF EXISTS public.payload_migrations_updated_at_idx;
DROP INDEX IF EXISTS public.payload_migrations_created_at_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_updated_at_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_users_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_testimonies_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_sermons_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_search_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_redirects_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_prayer_requests_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_posts_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_payload_folders_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_path_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_parent_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_pages_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_order_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_ministries_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_media_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_giving_records_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_forms_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_form_submissions_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_events_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_church_branches_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_categories_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_rels_announcements_id_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_global_slug_idx;
DROP INDEX IF EXISTS public.payload_locked_documents_created_at_idx;
DROP INDEX IF EXISTS public.payload_kv_key_idx;
DROP INDEX IF EXISTS public.payload_jobs_wait_until_idx;
DROP INDEX IF EXISTS public.payload_jobs_updated_at_idx;
DROP INDEX IF EXISTS public.payload_jobs_total_tried_idx;
DROP INDEX IF EXISTS public.payload_jobs_task_slug_idx;
DROP INDEX IF EXISTS public.payload_jobs_queue_idx;
DROP INDEX IF EXISTS public.payload_jobs_processing_idx;
DROP INDEX IF EXISTS public.payload_jobs_log_parent_id_idx;
DROP INDEX IF EXISTS public.payload_jobs_log_order_idx;
DROP INDEX IF EXISTS public.payload_jobs_has_error_idx;
DROP INDEX IF EXISTS public.payload_jobs_created_at_idx;
DROP INDEX IF EXISTS public.payload_jobs_completed_at_idx;
DROP INDEX IF EXISTS public.payload_folders_updated_at_idx;
DROP INDEX IF EXISTS public.payload_folders_name_idx;
DROP INDEX IF EXISTS public.payload_folders_folder_type_parent_idx;
DROP INDEX IF EXISTS public.payload_folders_folder_type_order_idx;
DROP INDEX IF EXISTS public.payload_folders_folder_idx;
DROP INDEX IF EXISTS public.payload_folders_created_at_idx;
DROP INDEX IF EXISTS public.pages_updated_at_idx;
DROP INDEX IF EXISTS public.pages_slug_idx;
DROP INDEX IF EXISTS public.pages_rels_posts_id_idx;
DROP INDEX IF EXISTS public.pages_rels_path_idx;
DROP INDEX IF EXISTS public.pages_rels_parent_idx;
DROP INDEX IF EXISTS public.pages_rels_pages_id_idx;
DROP INDEX IF EXISTS public.pages_rels_order_idx;
DROP INDEX IF EXISTS public.pages_rels_categories_id_idx;
DROP INDEX IF EXISTS public.pages_meta_meta_image_idx;
DROP INDEX IF EXISTS public.pages_locales_parent_id_idx;
DROP INDEX IF EXISTS public.pages_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.pages_hero_links_parent_id_idx;
DROP INDEX IF EXISTS public.pages_hero_links_order_idx;
DROP INDEX IF EXISTS public.pages_hero_hero_media_idx;
DROP INDEX IF EXISTS public.pages_created_at_idx;
DROP INDEX IF EXISTS public.pages_blocks_media_block_path_idx;
DROP INDEX IF EXISTS public.pages_blocks_media_block_parent_id_idx;
DROP INDEX IF EXISTS public.pages_blocks_media_block_order_idx;
DROP INDEX IF EXISTS public.pages_blocks_media_block_media_idx;
DROP INDEX IF EXISTS public.pages_blocks_form_block_path_idx;
DROP INDEX IF EXISTS public.pages_blocks_form_block_parent_id_idx;
DROP INDEX IF EXISTS public.pages_blocks_form_block_order_idx;
DROP INDEX IF EXISTS public.pages_blocks_form_block_form_idx;
DROP INDEX IF EXISTS public.pages_blocks_cta_path_idx;
DROP INDEX IF EXISTS public.pages_blocks_cta_parent_id_idx;
DROP INDEX IF EXISTS public.pages_blocks_cta_order_idx;
DROP INDEX IF EXISTS public.pages_blocks_cta_links_parent_id_idx;
DROP INDEX IF EXISTS public.pages_blocks_cta_links_order_idx;
DROP INDEX IF EXISTS public.pages_blocks_content_path_idx;
DROP INDEX IF EXISTS public.pages_blocks_content_parent_id_idx;
DROP INDEX IF EXISTS public.pages_blocks_content_order_idx;
DROP INDEX IF EXISTS public.pages_blocks_content_columns_parent_id_idx;
DROP INDEX IF EXISTS public.pages_blocks_content_columns_order_idx;
DROP INDEX IF EXISTS public.pages_blocks_archive_path_idx;
DROP INDEX IF EXISTS public.pages_blocks_archive_parent_id_idx;
DROP INDEX IF EXISTS public.pages_blocks_archive_order_idx;
DROP INDEX IF EXISTS public.pages__status_idx;
DROP INDEX IF EXISTS public.ministries_updated_at_idx;
DROP INDEX IF EXISTS public.ministries_slug_idx;
DROP INDEX IF EXISTS public.ministries_locales_parent_id_idx;
DROP INDEX IF EXISTS public.ministries_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.ministries_created_at_idx;
DROP INDEX IF EXISTS public.ministries_cover_image_idx;
DROP INDEX IF EXISTS public.media_updated_at_idx;
DROP INDEX IF EXISTS public.media_sizes_xlarge_sizes_xlarge_filename_idx;
DROP INDEX IF EXISTS public.media_sizes_thumbnail_sizes_thumbnail_filename_idx;
DROP INDEX IF EXISTS public.media_sizes_square_sizes_square_filename_idx;
DROP INDEX IF EXISTS public.media_sizes_small_sizes_small_filename_idx;
DROP INDEX IF EXISTS public.media_sizes_og_sizes_og_filename_idx;
DROP INDEX IF EXISTS public.media_sizes_medium_sizes_medium_filename_idx;
DROP INDEX IF EXISTS public.media_sizes_large_sizes_large_filename_idx;
DROP INDEX IF EXISTS public.media_folder_idx;
DROP INDEX IF EXISTS public.media_filename_idx;
DROP INDEX IF EXISTS public.media_created_at_idx;
DROP INDEX IF EXISTS public.header_rels_posts_id_idx;
DROP INDEX IF EXISTS public.header_rels_path_idx;
DROP INDEX IF EXISTS public.header_rels_parent_idx;
DROP INDEX IF EXISTS public.header_rels_pages_id_idx;
DROP INDEX IF EXISTS public.header_rels_order_idx;
DROP INDEX IF EXISTS public.header_rels_locale_idx;
DROP INDEX IF EXISTS public.header_nav_items_parent_id_idx;
DROP INDEX IF EXISTS public.header_nav_items_order_idx;
DROP INDEX IF EXISTS public.header_nav_items_locale_idx;
DROP INDEX IF EXISTS public.giving_records_updated_at_idx;
DROP INDEX IF EXISTS public.giving_records_reference_idx;
DROP INDEX IF EXISTS public.giving_records_created_at_idx;
DROP INDEX IF EXISTS public.forms_updated_at_idx;
DROP INDEX IF EXISTS public.forms_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_emails_parent_id_idx;
DROP INDEX IF EXISTS public.forms_emails_order_idx;
DROP INDEX IF EXISTS public.forms_emails_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_emails_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_created_at_idx;
DROP INDEX IF EXISTS public.forms_blocks_textarea_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_textarea_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_textarea_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_textarea_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_textarea_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_text_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_text_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_text_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_text_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_text_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_state_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_state_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_state_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_state_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_state_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_select_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_select_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_select_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_select_options_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_select_options_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_select_options_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_select_options_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_select_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_select_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_number_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_number_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_number_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_number_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_number_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_message_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_message_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_message_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_message_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_message_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_email_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_email_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_email_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_email_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_email_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_country_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_country_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_country_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_country_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_country_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.forms_blocks_checkbox_path_idx;
DROP INDEX IF EXISTS public.forms_blocks_checkbox_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_checkbox_order_idx;
DROP INDEX IF EXISTS public.forms_blocks_checkbox_locales_parent_id_idx;
DROP INDEX IF EXISTS public.forms_blocks_checkbox_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.form_submissions_updated_at_idx;
DROP INDEX IF EXISTS public.form_submissions_submission_data_parent_id_idx;
DROP INDEX IF EXISTS public.form_submissions_submission_data_order_idx;
DROP INDEX IF EXISTS public.form_submissions_form_idx;
DROP INDEX IF EXISTS public.form_submissions_created_at_idx;
DROP INDEX IF EXISTS public.footer_rels_posts_id_idx;
DROP INDEX IF EXISTS public.footer_rels_path_idx;
DROP INDEX IF EXISTS public.footer_rels_parent_idx;
DROP INDEX IF EXISTS public.footer_rels_pages_id_idx;
DROP INDEX IF EXISTS public.footer_rels_order_idx;
DROP INDEX IF EXISTS public.footer_rels_locale_idx;
DROP INDEX IF EXISTS public.footer_nav_items_parent_id_idx;
DROP INDEX IF EXISTS public.footer_nav_items_order_idx;
DROP INDEX IF EXISTS public.footer_nav_items_locale_idx;
DROP INDEX IF EXISTS public.events_updated_at_idx;
DROP INDEX IF EXISTS public.events_start_date_idx;
DROP INDEX IF EXISTS public.events_slug_idx;
DROP INDEX IF EXISTS public.events_locales_parent_id_idx;
DROP INDEX IF EXISTS public.events_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.events_created_at_idx;
DROP INDEX IF EXISTS public.events_cover_image_idx;
DROP INDEX IF EXISTS public.events_branch_idx;
DROP INDEX IF EXISTS public.church_settings_statement_of_faith_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_statement_of_faith_order_idx;
DROP INDEX IF EXISTS public.church_settings_statement_of_faith_locales_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_statement_of_faith_locales_locale_parent_id_;
DROP INDEX IF EXISTS public.church_settings_pillars_of_faith_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_pillars_of_faith_order_idx;
DROP INDEX IF EXISTS public.church_settings_pillars_of_faith_locales_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_pillars_of_faith_locales_locale_parent_id_un;
DROP INDEX IF EXISTS public.church_settings_pastor_welcome_pastor_welcome_pastor_pho_idx;
DROP INDEX IF EXISTS public.church_settings_ministry_objectives_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_ministry_objectives_order_idx;
DROP INDEX IF EXISTS public.church_settings_ministry_objectives_locales_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_ministry_objectives_locales_locale_parent_id;
DROP INDEX IF EXISTS public.church_settings_locales_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.church_settings_giving_projects_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_giving_projects_order_idx;
DROP INDEX IF EXISTS public.church_settings_giving_projects_locales_parent_id_idx;
DROP INDEX IF EXISTS public.church_settings_giving_projects_locales_locale_parent_id_uni;
DROP INDEX IF EXISTS public.church_branches_updated_at_idx;
DROP INDEX IF EXISTS public.church_branches_slug_idx;
DROP INDEX IF EXISTS public.church_branches_service_times_parent_id_idx;
DROP INDEX IF EXISTS public.church_branches_service_times_order_idx;
DROP INDEX IF EXISTS public.church_branches_service_times_locales_parent_id_idx;
DROP INDEX IF EXISTS public.church_branches_service_times_locales_locale_parent_id_uniqu;
DROP INDEX IF EXISTS public.church_branches_locales_parent_id_idx;
DROP INDEX IF EXISTS public.church_branches_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.church_branches_hero_image_idx;
DROP INDEX IF EXISTS public.church_branches_created_at_idx;
DROP INDEX IF EXISTS public.categories_updated_at_idx;
DROP INDEX IF EXISTS public.categories_slug_idx;
DROP INDEX IF EXISTS public.categories_parent_idx;
DROP INDEX IF EXISTS public.categories_created_at_idx;
DROP INDEX IF EXISTS public.categories_breadcrumbs_parent_id_idx;
DROP INDEX IF EXISTS public.categories_breadcrumbs_order_idx;
DROP INDEX IF EXISTS public.categories_breadcrumbs_locale_idx;
DROP INDEX IF EXISTS public.categories_breadcrumbs_doc_idx;
DROP INDEX IF EXISTS public.announcements_updated_at_idx;
DROP INDEX IF EXISTS public.announcements_locales_parent_id_idx;
DROP INDEX IF EXISTS public.announcements_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public.announcements_created_at_idx;
DROP INDEX IF EXISTS public.announcements_branch_idx;
DROP INDEX IF EXISTS public._posts_v_version_version_updated_at_idx;
DROP INDEX IF EXISTS public._posts_v_version_version_slug_idx;
DROP INDEX IF EXISTS public._posts_v_version_version_hero_image_idx;
DROP INDEX IF EXISTS public._posts_v_version_version_created_at_idx;
DROP INDEX IF EXISTS public._posts_v_version_version__status_idx;
DROP INDEX IF EXISTS public._posts_v_version_populated_authors_parent_id_idx;
DROP INDEX IF EXISTS public._posts_v_version_populated_authors_order_idx;
DROP INDEX IF EXISTS public._posts_v_version_meta_version_meta_image_idx;
DROP INDEX IF EXISTS public._posts_v_updated_at_idx;
DROP INDEX IF EXISTS public._posts_v_snapshot_idx;
DROP INDEX IF EXISTS public._posts_v_rels_users_id_idx;
DROP INDEX IF EXISTS public._posts_v_rels_posts_id_idx;
DROP INDEX IF EXISTS public._posts_v_rels_path_idx;
DROP INDEX IF EXISTS public._posts_v_rels_parent_idx;
DROP INDEX IF EXISTS public._posts_v_rels_order_idx;
DROP INDEX IF EXISTS public._posts_v_rels_categories_id_idx;
DROP INDEX IF EXISTS public._posts_v_published_locale_idx;
DROP INDEX IF EXISTS public._posts_v_parent_idx;
DROP INDEX IF EXISTS public._posts_v_locales_parent_id_idx;
DROP INDEX IF EXISTS public._posts_v_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public._posts_v_latest_idx;
DROP INDEX IF EXISTS public._posts_v_created_at_idx;
DROP INDEX IF EXISTS public._posts_v_autosave_idx;
DROP INDEX IF EXISTS public._pages_v_version_version_updated_at_idx;
DROP INDEX IF EXISTS public._pages_v_version_version_slug_idx;
DROP INDEX IF EXISTS public._pages_v_version_version_created_at_idx;
DROP INDEX IF EXISTS public._pages_v_version_version__status_idx;
DROP INDEX IF EXISTS public._pages_v_version_meta_version_meta_image_idx;
DROP INDEX IF EXISTS public._pages_v_version_hero_version_hero_media_idx;
DROP INDEX IF EXISTS public._pages_v_version_hero_links_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_version_hero_links_order_idx;
DROP INDEX IF EXISTS public._pages_v_updated_at_idx;
DROP INDEX IF EXISTS public._pages_v_snapshot_idx;
DROP INDEX IF EXISTS public._pages_v_rels_posts_id_idx;
DROP INDEX IF EXISTS public._pages_v_rels_path_idx;
DROP INDEX IF EXISTS public._pages_v_rels_parent_idx;
DROP INDEX IF EXISTS public._pages_v_rels_pages_id_idx;
DROP INDEX IF EXISTS public._pages_v_rels_order_idx;
DROP INDEX IF EXISTS public._pages_v_rels_categories_id_idx;
DROP INDEX IF EXISTS public._pages_v_published_locale_idx;
DROP INDEX IF EXISTS public._pages_v_parent_idx;
DROP INDEX IF EXISTS public._pages_v_locales_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_locales_locale_parent_id_unique;
DROP INDEX IF EXISTS public._pages_v_latest_idx;
DROP INDEX IF EXISTS public._pages_v_created_at_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_media_block_path_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_media_block_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_media_block_order_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_media_block_media_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_form_block_path_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_form_block_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_form_block_order_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_form_block_form_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_cta_path_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_cta_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_cta_order_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_cta_links_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_cta_links_order_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_content_path_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_content_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_content_order_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_content_columns_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_content_columns_order_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_archive_path_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_archive_parent_id_idx;
DROP INDEX IF EXISTS public._pages_v_blocks_archive_order_idx;
DROP INDEX IF EXISTS public._pages_v_autosave_idx;
ALTER TABLE IF EXISTS ONLY public.users_sessions DROP CONSTRAINT IF EXISTS users_sessions_pkey;
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS users_pkey;
ALTER TABLE IF EXISTS ONLY public.testimonies DROP CONSTRAINT IF EXISTS testimonies_pkey;
ALTER TABLE IF EXISTS ONLY public.testimonies_locales DROP CONSTRAINT IF EXISTS testimonies_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.sermons_topics DROP CONSTRAINT IF EXISTS sermons_topics_pkey;
ALTER TABLE IF EXISTS ONLY public.sermons DROP CONSTRAINT IF EXISTS sermons_pkey;
ALTER TABLE IF EXISTS ONLY public.sermons_locales DROP CONSTRAINT IF EXISTS sermons_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.search_rels DROP CONSTRAINT IF EXISTS search_rels_pkey;
ALTER TABLE IF EXISTS ONLY public.search DROP CONSTRAINT IF EXISTS search_pkey;
ALTER TABLE IF EXISTS ONLY public.search_locales DROP CONSTRAINT IF EXISTS search_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.search_categories DROP CONSTRAINT IF EXISTS search_categories_pkey;
ALTER TABLE IF EXISTS ONLY public.redirects_rels DROP CONSTRAINT IF EXISTS redirects_rels_pkey;
ALTER TABLE IF EXISTS ONLY public.redirects DROP CONSTRAINT IF EXISTS redirects_pkey;
ALTER TABLE IF EXISTS ONLY public.radio_settings_program_schedule DROP CONSTRAINT IF EXISTS radio_settings_program_schedule_pkey;
ALTER TABLE IF EXISTS ONLY public.radio_settings_program_schedule_locales DROP CONSTRAINT IF EXISTS radio_settings_program_schedule_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.radio_settings DROP CONSTRAINT IF EXISTS radio_settings_pkey;
ALTER TABLE IF EXISTS ONLY public.radio_settings_locales DROP CONSTRAINT IF EXISTS radio_settings_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.prayer_requests DROP CONSTRAINT IF EXISTS prayer_requests_pkey;
ALTER TABLE IF EXISTS ONLY public.posts_rels DROP CONSTRAINT IF EXISTS posts_rels_pkey;
ALTER TABLE IF EXISTS ONLY public.posts_populated_authors DROP CONSTRAINT IF EXISTS posts_populated_authors_pkey;
ALTER TABLE IF EXISTS ONLY public.posts DROP CONSTRAINT IF EXISTS posts_pkey;
ALTER TABLE IF EXISTS ONLY public.posts_locales DROP CONSTRAINT IF EXISTS posts_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_preferences_rels DROP CONSTRAINT IF EXISTS payload_preferences_rels_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_preferences DROP CONSTRAINT IF EXISTS payload_preferences_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_migrations DROP CONSTRAINT IF EXISTS payload_migrations_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents_rels DROP CONSTRAINT IF EXISTS payload_locked_documents_rels_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_locked_documents DROP CONSTRAINT IF EXISTS payload_locked_documents_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_kv DROP CONSTRAINT IF EXISTS payload_kv_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_jobs DROP CONSTRAINT IF EXISTS payload_jobs_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_jobs_log DROP CONSTRAINT IF EXISTS payload_jobs_log_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_folders DROP CONSTRAINT IF EXISTS payload_folders_pkey;
ALTER TABLE IF EXISTS ONLY public.payload_folders_folder_type DROP CONSTRAINT IF EXISTS payload_folders_folder_type_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_rels DROP CONSTRAINT IF EXISTS pages_rels_pkey;
ALTER TABLE IF EXISTS ONLY public.pages DROP CONSTRAINT IF EXISTS pages_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_locales DROP CONSTRAINT IF EXISTS pages_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_hero_links DROP CONSTRAINT IF EXISTS pages_hero_links_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_media_block DROP CONSTRAINT IF EXISTS pages_blocks_media_block_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_form_block DROP CONSTRAINT IF EXISTS pages_blocks_form_block_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_cta DROP CONSTRAINT IF EXISTS pages_blocks_cta_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_cta_links DROP CONSTRAINT IF EXISTS pages_blocks_cta_links_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_content DROP CONSTRAINT IF EXISTS pages_blocks_content_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_content_columns DROP CONSTRAINT IF EXISTS pages_blocks_content_columns_pkey;
ALTER TABLE IF EXISTS ONLY public.pages_blocks_archive DROP CONSTRAINT IF EXISTS pages_blocks_archive_pkey;
ALTER TABLE IF EXISTS ONLY public.ministries DROP CONSTRAINT IF EXISTS ministries_pkey;
ALTER TABLE IF EXISTS ONLY public.ministries_locales DROP CONSTRAINT IF EXISTS ministries_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.media DROP CONSTRAINT IF EXISTS media_pkey;
ALTER TABLE IF EXISTS ONLY public.header_rels DROP CONSTRAINT IF EXISTS header_rels_pkey;
ALTER TABLE IF EXISTS ONLY public.header DROP CONSTRAINT IF EXISTS header_pkey;
ALTER TABLE IF EXISTS ONLY public.header_nav_items DROP CONSTRAINT IF EXISTS header_nav_items_pkey;
ALTER TABLE IF EXISTS ONLY public.giving_records DROP CONSTRAINT IF EXISTS giving_records_pkey;
ALTER TABLE IF EXISTS ONLY public.forms DROP CONSTRAINT IF EXISTS forms_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_locales DROP CONSTRAINT IF EXISTS forms_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_emails DROP CONSTRAINT IF EXISTS forms_emails_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_emails_locales DROP CONSTRAINT IF EXISTS forms_emails_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_textarea DROP CONSTRAINT IF EXISTS forms_blocks_textarea_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_textarea_locales DROP CONSTRAINT IF EXISTS forms_blocks_textarea_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_text DROP CONSTRAINT IF EXISTS forms_blocks_text_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_text_locales DROP CONSTRAINT IF EXISTS forms_blocks_text_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_state DROP CONSTRAINT IF EXISTS forms_blocks_state_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_state_locales DROP CONSTRAINT IF EXISTS forms_blocks_state_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_select DROP CONSTRAINT IF EXISTS forms_blocks_select_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_select_options DROP CONSTRAINT IF EXISTS forms_blocks_select_options_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_select_options_locales DROP CONSTRAINT IF EXISTS forms_blocks_select_options_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_select_locales DROP CONSTRAINT IF EXISTS forms_blocks_select_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_number DROP CONSTRAINT IF EXISTS forms_blocks_number_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_number_locales DROP CONSTRAINT IF EXISTS forms_blocks_number_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_message DROP CONSTRAINT IF EXISTS forms_blocks_message_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_message_locales DROP CONSTRAINT IF EXISTS forms_blocks_message_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_email DROP CONSTRAINT IF EXISTS forms_blocks_email_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_email_locales DROP CONSTRAINT IF EXISTS forms_blocks_email_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_country DROP CONSTRAINT IF EXISTS forms_blocks_country_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_country_locales DROP CONSTRAINT IF EXISTS forms_blocks_country_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_checkbox DROP CONSTRAINT IF EXISTS forms_blocks_checkbox_pkey;
ALTER TABLE IF EXISTS ONLY public.forms_blocks_checkbox_locales DROP CONSTRAINT IF EXISTS forms_blocks_checkbox_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.form_submissions_submission_data DROP CONSTRAINT IF EXISTS form_submissions_submission_data_pkey;
ALTER TABLE IF EXISTS ONLY public.form_submissions DROP CONSTRAINT IF EXISTS form_submissions_pkey;
ALTER TABLE IF EXISTS ONLY public.footer_rels DROP CONSTRAINT IF EXISTS footer_rels_pkey;
ALTER TABLE IF EXISTS ONLY public.footer DROP CONSTRAINT IF EXISTS footer_pkey;
ALTER TABLE IF EXISTS ONLY public.footer_nav_items DROP CONSTRAINT IF EXISTS footer_nav_items_pkey;
ALTER TABLE IF EXISTS ONLY public.events DROP CONSTRAINT IF EXISTS events_pkey;
ALTER TABLE IF EXISTS ONLY public.events_locales DROP CONSTRAINT IF EXISTS events_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_statement_of_faith DROP CONSTRAINT IF EXISTS church_settings_statement_of_faith_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_statement_of_faith_locales DROP CONSTRAINT IF EXISTS church_settings_statement_of_faith_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings DROP CONSTRAINT IF EXISTS church_settings_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_pillars_of_faith DROP CONSTRAINT IF EXISTS church_settings_pillars_of_faith_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_pillars_of_faith_locales DROP CONSTRAINT IF EXISTS church_settings_pillars_of_faith_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_ministry_objectives DROP CONSTRAINT IF EXISTS church_settings_ministry_objectives_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_ministry_objectives_locales DROP CONSTRAINT IF EXISTS church_settings_ministry_objectives_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_locales DROP CONSTRAINT IF EXISTS church_settings_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_giving_projects DROP CONSTRAINT IF EXISTS church_settings_giving_projects_pkey;
ALTER TABLE IF EXISTS ONLY public.church_settings_giving_projects_locales DROP CONSTRAINT IF EXISTS church_settings_giving_projects_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.church_branches_service_times DROP CONSTRAINT IF EXISTS church_branches_service_times_pkey;
ALTER TABLE IF EXISTS ONLY public.church_branches_service_times_locales DROP CONSTRAINT IF EXISTS church_branches_service_times_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.church_branches DROP CONSTRAINT IF EXISTS church_branches_pkey;
ALTER TABLE IF EXISTS ONLY public.church_branches_locales DROP CONSTRAINT IF EXISTS church_branches_locales_pkey;
ALTER TABLE IF EXISTS ONLY public.categories DROP CONSTRAINT IF EXISTS categories_pkey;
ALTER TABLE IF EXISTS ONLY public.categories_breadcrumbs DROP CONSTRAINT IF EXISTS categories_breadcrumbs_pkey;
ALTER TABLE IF EXISTS ONLY public.announcements DROP CONSTRAINT IF EXISTS announcements_pkey;
ALTER TABLE IF EXISTS ONLY public.announcements_locales DROP CONSTRAINT IF EXISTS announcements_locales_pkey;
ALTER TABLE IF EXISTS ONLY public._posts_v_version_populated_authors DROP CONSTRAINT IF EXISTS _posts_v_version_populated_authors_pkey;
ALTER TABLE IF EXISTS ONLY public._posts_v_rels DROP CONSTRAINT IF EXISTS _posts_v_rels_pkey;
ALTER TABLE IF EXISTS ONLY public._posts_v DROP CONSTRAINT IF EXISTS _posts_v_pkey;
ALTER TABLE IF EXISTS ONLY public._posts_v_locales DROP CONSTRAINT IF EXISTS _posts_v_locales_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_version_hero_links DROP CONSTRAINT IF EXISTS _pages_v_version_hero_links_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_rels DROP CONSTRAINT IF EXISTS _pages_v_rels_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v DROP CONSTRAINT IF EXISTS _pages_v_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_locales DROP CONSTRAINT IF EXISTS _pages_v_locales_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_media_block DROP CONSTRAINT IF EXISTS _pages_v_blocks_media_block_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_form_block DROP CONSTRAINT IF EXISTS _pages_v_blocks_form_block_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_cta DROP CONSTRAINT IF EXISTS _pages_v_blocks_cta_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_cta_links DROP CONSTRAINT IF EXISTS _pages_v_blocks_cta_links_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_content DROP CONSTRAINT IF EXISTS _pages_v_blocks_content_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_content_columns DROP CONSTRAINT IF EXISTS _pages_v_blocks_content_columns_pkey;
ALTER TABLE IF EXISTS ONLY public._pages_v_blocks_archive DROP CONSTRAINT IF EXISTS _pages_v_blocks_archive_pkey;
ALTER TABLE IF EXISTS public.users ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.testimonies_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.testimonies ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.sermons_topics ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.sermons_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.sermons ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.search_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.search_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.search ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.redirects_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.redirects ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.radio_settings_program_schedule_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.radio_settings_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.radio_settings ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.prayer_requests ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.posts_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.posts_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.posts ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_preferences_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_preferences ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_migrations ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_locked_documents_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_locked_documents ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_kv ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_jobs ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_folders_folder_type ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.payload_folders ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.pages_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.pages_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.pages ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.ministries_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.ministries ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.media ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.header_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.header ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.giving_records ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_emails_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_textarea_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_text_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_state_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_select_options_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_select_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_number_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_message_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_email_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_country_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms_blocks_checkbox_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.forms ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.form_submissions ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.footer_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.footer ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.events_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.events ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_settings_statement_of_faith_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_settings_pillars_of_faith_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_settings_ministry_objectives_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_settings_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_settings_giving_projects_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_settings ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_branches_service_times_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_branches_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.church_branches ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.categories ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.announcements_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.announcements ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._posts_v_version_populated_authors ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._posts_v_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._posts_v_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._posts_v ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_version_hero_links ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_rels ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_locales ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_blocks_media_block ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_blocks_form_block ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_blocks_cta_links ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_blocks_cta ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_blocks_content_columns ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_blocks_content ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v_blocks_archive ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public._pages_v ALTER COLUMN id DROP DEFAULT;
DROP TABLE IF EXISTS public.users_sessions;
DROP SEQUENCE IF EXISTS public.users_id_seq;
DROP TABLE IF EXISTS public.users;
DROP SEQUENCE IF EXISTS public.testimonies_locales_id_seq;
DROP TABLE IF EXISTS public.testimonies_locales;
DROP SEQUENCE IF EXISTS public.testimonies_id_seq;
DROP TABLE IF EXISTS public.testimonies;
DROP SEQUENCE IF EXISTS public.sermons_topics_id_seq;
DROP TABLE IF EXISTS public.sermons_topics;
DROP SEQUENCE IF EXISTS public.sermons_locales_id_seq;
DROP TABLE IF EXISTS public.sermons_locales;
DROP SEQUENCE IF EXISTS public.sermons_id_seq;
DROP TABLE IF EXISTS public.sermons;
DROP SEQUENCE IF EXISTS public.search_rels_id_seq;
DROP TABLE IF EXISTS public.search_rels;
DROP SEQUENCE IF EXISTS public.search_locales_id_seq;
DROP TABLE IF EXISTS public.search_locales;
DROP SEQUENCE IF EXISTS public.search_id_seq;
DROP TABLE IF EXISTS public.search_categories;
DROP TABLE IF EXISTS public.search;
DROP SEQUENCE IF EXISTS public.redirects_rels_id_seq;
DROP TABLE IF EXISTS public.redirects_rels;
DROP SEQUENCE IF EXISTS public.redirects_id_seq;
DROP TABLE IF EXISTS public.redirects;
DROP SEQUENCE IF EXISTS public.radio_settings_program_schedule_locales_id_seq;
DROP TABLE IF EXISTS public.radio_settings_program_schedule_locales;
DROP TABLE IF EXISTS public.radio_settings_program_schedule;
DROP SEQUENCE IF EXISTS public.radio_settings_locales_id_seq;
DROP TABLE IF EXISTS public.radio_settings_locales;
DROP SEQUENCE IF EXISTS public.radio_settings_id_seq;
DROP TABLE IF EXISTS public.radio_settings;
DROP SEQUENCE IF EXISTS public.prayer_requests_id_seq;
DROP TABLE IF EXISTS public.prayer_requests;
DROP SEQUENCE IF EXISTS public.posts_rels_id_seq;
DROP TABLE IF EXISTS public.posts_rels;
DROP TABLE IF EXISTS public.posts_populated_authors;
DROP SEQUENCE IF EXISTS public.posts_locales_id_seq;
DROP TABLE IF EXISTS public.posts_locales;
DROP SEQUENCE IF EXISTS public.posts_id_seq;
DROP TABLE IF EXISTS public.posts;
DROP SEQUENCE IF EXISTS public.payload_preferences_rels_id_seq;
DROP TABLE IF EXISTS public.payload_preferences_rels;
DROP SEQUENCE IF EXISTS public.payload_preferences_id_seq;
DROP TABLE IF EXISTS public.payload_preferences;
DROP SEQUENCE IF EXISTS public.payload_migrations_id_seq;
DROP TABLE IF EXISTS public.payload_migrations;
DROP SEQUENCE IF EXISTS public.payload_locked_documents_rels_id_seq;
DROP TABLE IF EXISTS public.payload_locked_documents_rels;
DROP SEQUENCE IF EXISTS public.payload_locked_documents_id_seq;
DROP TABLE IF EXISTS public.payload_locked_documents;
DROP SEQUENCE IF EXISTS public.payload_kv_id_seq;
DROP TABLE IF EXISTS public.payload_kv;
DROP TABLE IF EXISTS public.payload_jobs_log;
DROP SEQUENCE IF EXISTS public.payload_jobs_id_seq;
DROP TABLE IF EXISTS public.payload_jobs;
DROP SEQUENCE IF EXISTS public.payload_folders_id_seq;
DROP SEQUENCE IF EXISTS public.payload_folders_folder_type_id_seq;
DROP TABLE IF EXISTS public.payload_folders_folder_type;
DROP TABLE IF EXISTS public.payload_folders;
DROP SEQUENCE IF EXISTS public.pages_rels_id_seq;
DROP TABLE IF EXISTS public.pages_rels;
DROP SEQUENCE IF EXISTS public.pages_locales_id_seq;
DROP TABLE IF EXISTS public.pages_locales;
DROP SEQUENCE IF EXISTS public.pages_id_seq;
DROP TABLE IF EXISTS public.pages_hero_links;
DROP TABLE IF EXISTS public.pages_blocks_media_block;
DROP TABLE IF EXISTS public.pages_blocks_form_block;
DROP TABLE IF EXISTS public.pages_blocks_cta_links;
DROP TABLE IF EXISTS public.pages_blocks_cta;
DROP TABLE IF EXISTS public.pages_blocks_content_columns;
DROP TABLE IF EXISTS public.pages_blocks_content;
DROP TABLE IF EXISTS public.pages_blocks_archive;
DROP TABLE IF EXISTS public.pages;
DROP SEQUENCE IF EXISTS public.ministries_locales_id_seq;
DROP TABLE IF EXISTS public.ministries_locales;
DROP SEQUENCE IF EXISTS public.ministries_id_seq;
DROP TABLE IF EXISTS public.ministries;
DROP SEQUENCE IF EXISTS public.media_id_seq;
DROP TABLE IF EXISTS public.media;
DROP SEQUENCE IF EXISTS public.header_rels_id_seq;
DROP TABLE IF EXISTS public.header_rels;
DROP TABLE IF EXISTS public.header_nav_items;
DROP SEQUENCE IF EXISTS public.header_id_seq;
DROP TABLE IF EXISTS public.header;
DROP SEQUENCE IF EXISTS public.giving_records_id_seq;
DROP TABLE IF EXISTS public.giving_records;
DROP SEQUENCE IF EXISTS public.forms_locales_id_seq;
DROP TABLE IF EXISTS public.forms_locales;
DROP SEQUENCE IF EXISTS public.forms_id_seq;
DROP SEQUENCE IF EXISTS public.forms_emails_locales_id_seq;
DROP TABLE IF EXISTS public.forms_emails_locales;
DROP TABLE IF EXISTS public.forms_emails;
DROP SEQUENCE IF EXISTS public.forms_blocks_textarea_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_textarea_locales;
DROP TABLE IF EXISTS public.forms_blocks_textarea;
DROP SEQUENCE IF EXISTS public.forms_blocks_text_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_text_locales;
DROP TABLE IF EXISTS public.forms_blocks_text;
DROP SEQUENCE IF EXISTS public.forms_blocks_state_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_state_locales;
DROP TABLE IF EXISTS public.forms_blocks_state;
DROP SEQUENCE IF EXISTS public.forms_blocks_select_options_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_select_options_locales;
DROP TABLE IF EXISTS public.forms_blocks_select_options;
DROP SEQUENCE IF EXISTS public.forms_blocks_select_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_select_locales;
DROP TABLE IF EXISTS public.forms_blocks_select;
DROP SEQUENCE IF EXISTS public.forms_blocks_number_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_number_locales;
DROP TABLE IF EXISTS public.forms_blocks_number;
DROP SEQUENCE IF EXISTS public.forms_blocks_message_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_message_locales;
DROP TABLE IF EXISTS public.forms_blocks_message;
DROP SEQUENCE IF EXISTS public.forms_blocks_email_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_email_locales;
DROP TABLE IF EXISTS public.forms_blocks_email;
DROP SEQUENCE IF EXISTS public.forms_blocks_country_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_country_locales;
DROP TABLE IF EXISTS public.forms_blocks_country;
DROP SEQUENCE IF EXISTS public.forms_blocks_checkbox_locales_id_seq;
DROP TABLE IF EXISTS public.forms_blocks_checkbox_locales;
DROP TABLE IF EXISTS public.forms_blocks_checkbox;
DROP TABLE IF EXISTS public.forms;
DROP TABLE IF EXISTS public.form_submissions_submission_data;
DROP SEQUENCE IF EXISTS public.form_submissions_id_seq;
DROP TABLE IF EXISTS public.form_submissions;
DROP SEQUENCE IF EXISTS public.footer_rels_id_seq;
DROP TABLE IF EXISTS public.footer_rels;
DROP TABLE IF EXISTS public.footer_nav_items;
DROP SEQUENCE IF EXISTS public.footer_id_seq;
DROP TABLE IF EXISTS public.footer;
DROP SEQUENCE IF EXISTS public.events_locales_id_seq;
DROP TABLE IF EXISTS public.events_locales;
DROP SEQUENCE IF EXISTS public.events_id_seq;
DROP TABLE IF EXISTS public.events;
DROP SEQUENCE IF EXISTS public.church_settings_statement_of_faith_locales_id_seq;
DROP TABLE IF EXISTS public.church_settings_statement_of_faith_locales;
DROP TABLE IF EXISTS public.church_settings_statement_of_faith;
DROP SEQUENCE IF EXISTS public.church_settings_pillars_of_faith_locales_id_seq;
DROP TABLE IF EXISTS public.church_settings_pillars_of_faith_locales;
DROP TABLE IF EXISTS public.church_settings_pillars_of_faith;
DROP SEQUENCE IF EXISTS public.church_settings_ministry_objectives_locales_id_seq;
DROP TABLE IF EXISTS public.church_settings_ministry_objectives_locales;
DROP TABLE IF EXISTS public.church_settings_ministry_objectives;
DROP SEQUENCE IF EXISTS public.church_settings_locales_id_seq;
DROP TABLE IF EXISTS public.church_settings_locales;
DROP SEQUENCE IF EXISTS public.church_settings_id_seq;
DROP SEQUENCE IF EXISTS public.church_settings_giving_projects_locales_id_seq;
DROP TABLE IF EXISTS public.church_settings_giving_projects_locales;
DROP TABLE IF EXISTS public.church_settings_giving_projects;
DROP TABLE IF EXISTS public.church_settings;
DROP SEQUENCE IF EXISTS public.church_branches_service_times_locales_id_seq;
DROP TABLE IF EXISTS public.church_branches_service_times_locales;
DROP TABLE IF EXISTS public.church_branches_service_times;
DROP SEQUENCE IF EXISTS public.church_branches_locales_id_seq;
DROP TABLE IF EXISTS public.church_branches_locales;
DROP SEQUENCE IF EXISTS public.church_branches_id_seq;
DROP TABLE IF EXISTS public.church_branches;
DROP SEQUENCE IF EXISTS public.categories_id_seq;
DROP TABLE IF EXISTS public.categories_breadcrumbs;
DROP TABLE IF EXISTS public.categories;
DROP SEQUENCE IF EXISTS public.announcements_locales_id_seq;
DROP TABLE IF EXISTS public.announcements_locales;
DROP SEQUENCE IF EXISTS public.announcements_id_seq;
DROP TABLE IF EXISTS public.announcements;
DROP SEQUENCE IF EXISTS public._posts_v_version_populated_authors_id_seq;
DROP TABLE IF EXISTS public._posts_v_version_populated_authors;
DROP SEQUENCE IF EXISTS public._posts_v_rels_id_seq;
DROP TABLE IF EXISTS public._posts_v_rels;
DROP SEQUENCE IF EXISTS public._posts_v_locales_id_seq;
DROP TABLE IF EXISTS public._posts_v_locales;
DROP SEQUENCE IF EXISTS public._posts_v_id_seq;
DROP TABLE IF EXISTS public._posts_v;
DROP SEQUENCE IF EXISTS public._pages_v_version_hero_links_id_seq;
DROP TABLE IF EXISTS public._pages_v_version_hero_links;
DROP SEQUENCE IF EXISTS public._pages_v_rels_id_seq;
DROP TABLE IF EXISTS public._pages_v_rels;
DROP SEQUENCE IF EXISTS public._pages_v_locales_id_seq;
DROP TABLE IF EXISTS public._pages_v_locales;
DROP SEQUENCE IF EXISTS public._pages_v_id_seq;
DROP SEQUENCE IF EXISTS public._pages_v_blocks_media_block_id_seq;
DROP TABLE IF EXISTS public._pages_v_blocks_media_block;
DROP SEQUENCE IF EXISTS public._pages_v_blocks_form_block_id_seq;
DROP TABLE IF EXISTS public._pages_v_blocks_form_block;
DROP SEQUENCE IF EXISTS public._pages_v_blocks_cta_links_id_seq;
DROP TABLE IF EXISTS public._pages_v_blocks_cta_links;
DROP SEQUENCE IF EXISTS public._pages_v_blocks_cta_id_seq;
DROP TABLE IF EXISTS public._pages_v_blocks_cta;
DROP SEQUENCE IF EXISTS public._pages_v_blocks_content_id_seq;
DROP SEQUENCE IF EXISTS public._pages_v_blocks_content_columns_id_seq;
DROP TABLE IF EXISTS public._pages_v_blocks_content_columns;
DROP TABLE IF EXISTS public._pages_v_blocks_content;
DROP SEQUENCE IF EXISTS public._pages_v_blocks_archive_id_seq;
DROP TABLE IF EXISTS public._pages_v_blocks_archive;
DROP TABLE IF EXISTS public._pages_v;
DROP TYPE IF EXISTS public.enum_users_role;
DROP TYPE IF EXISTS public.enum_testimonies_moderation_status;
DROP TYPE IF EXISTS public.enum_sermons_topics;
DROP TYPE IF EXISTS public.enum_sermons_language;
DROP TYPE IF EXISTS public.enum_redirects_to_type;
DROP TYPE IF EXISTS public.enum_prayer_requests_status;
DROP TYPE IF EXISTS public.enum_posts_status;
DROP TYPE IF EXISTS public.enum_payload_jobs_task_slug;
DROP TYPE IF EXISTS public.enum_payload_jobs_log_task_slug;
DROP TYPE IF EXISTS public.enum_payload_jobs_log_state;
DROP TYPE IF EXISTS public.enum_payload_folders_folder_type;
DROP TYPE IF EXISTS public.enum_pages_status;
DROP TYPE IF EXISTS public.enum_pages_hero_type;
DROP TYPE IF EXISTS public.enum_pages_hero_links_link_type;
DROP TYPE IF EXISTS public.enum_pages_hero_links_link_appearance;
DROP TYPE IF EXISTS public.enum_pages_blocks_cta_links_link_type;
DROP TYPE IF EXISTS public.enum_pages_blocks_cta_links_link_appearance;
DROP TYPE IF EXISTS public.enum_pages_blocks_content_columns_size;
DROP TYPE IF EXISTS public.enum_pages_blocks_content_columns_link_type;
DROP TYPE IF EXISTS public.enum_pages_blocks_content_columns_link_appearance;
DROP TYPE IF EXISTS public.enum_pages_blocks_archive_relation_to;
DROP TYPE IF EXISTS public.enum_pages_blocks_archive_populate_by;
DROP TYPE IF EXISTS public.enum_header_nav_items_link_type;
DROP TYPE IF EXISTS public.enum_giving_records_status;
DROP TYPE IF EXISTS public.enum_giving_records_provider;
DROP TYPE IF EXISTS public.enum_giving_records_fund;
DROP TYPE IF EXISTS public.enum_giving_records_frequency;
DROP TYPE IF EXISTS public.enum_giving_records_currency;
DROP TYPE IF EXISTS public.enum_giving_records_channel;
DROP TYPE IF EXISTS public.enum_forms_confirmation_type;
DROP TYPE IF EXISTS public.enum_footer_nav_items_link_type;
DROP TYPE IF EXISTS public.enum_church_branches_status;
DROP TYPE IF EXISTS public.enum_church_branches_service_times_day;
DROP TYPE IF EXISTS public.enum_announcements_priority;
DROP TYPE IF EXISTS public.enum__posts_v_version_status;
DROP TYPE IF EXISTS public.enum__posts_v_published_locale;
DROP TYPE IF EXISTS public.enum__pages_v_version_status;
DROP TYPE IF EXISTS public.enum__pages_v_version_hero_type;
DROP TYPE IF EXISTS public.enum__pages_v_version_hero_links_link_type;
DROP TYPE IF EXISTS public.enum__pages_v_version_hero_links_link_appearance;
DROP TYPE IF EXISTS public.enum__pages_v_published_locale;
DROP TYPE IF EXISTS public.enum__pages_v_blocks_cta_links_link_type;
DROP TYPE IF EXISTS public.enum__pages_v_blocks_cta_links_link_appearance;
DROP TYPE IF EXISTS public.enum__pages_v_blocks_content_columns_size;
DROP TYPE IF EXISTS public.enum__pages_v_blocks_content_columns_link_type;
DROP TYPE IF EXISTS public.enum__pages_v_blocks_content_columns_link_appearance;
DROP TYPE IF EXISTS public.enum__pages_v_blocks_archive_relation_to;
DROP TYPE IF EXISTS public.enum__pages_v_blocks_archive_populate_by;
DROP TYPE IF EXISTS public._locales;
--
-- Name: _locales; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public._locales AS ENUM (
    'en',
    'sw'
);


--
-- Name: enum__pages_v_blocks_archive_populate_by; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_archive_populate_by AS ENUM (
    'collection',
    'selection'
);


--
-- Name: enum__pages_v_blocks_archive_relation_to; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_archive_relation_to AS ENUM (
    'posts'
);


--
-- Name: enum__pages_v_blocks_content_columns_link_appearance; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_content_columns_link_appearance AS ENUM (
    'default',
    'outline'
);


--
-- Name: enum__pages_v_blocks_content_columns_link_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_content_columns_link_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum__pages_v_blocks_content_columns_size; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_content_columns_size AS ENUM (
    'oneThird',
    'half',
    'twoThirds',
    'full'
);


--
-- Name: enum__pages_v_blocks_cta_links_link_appearance; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_cta_links_link_appearance AS ENUM (
    'default',
    'outline'
);


--
-- Name: enum__pages_v_blocks_cta_links_link_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_cta_links_link_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum__pages_v_published_locale; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_published_locale AS ENUM (
    'en',
    'sw'
);


--
-- Name: enum__pages_v_version_hero_links_link_appearance; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_version_hero_links_link_appearance AS ENUM (
    'default',
    'outline'
);


--
-- Name: enum__pages_v_version_hero_links_link_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_version_hero_links_link_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum__pages_v_version_hero_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_version_hero_type AS ENUM (
    'none',
    'highImpact',
    'mediumImpact',
    'lowImpact'
);


--
-- Name: enum__pages_v_version_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__pages_v_version_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum__posts_v_published_locale; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__posts_v_published_locale AS ENUM (
    'en',
    'sw'
);


--
-- Name: enum__posts_v_version_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum__posts_v_version_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum_announcements_priority; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_announcements_priority AS ENUM (
    'normal',
    'urgent'
);


--
-- Name: enum_church_branches_service_times_day; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_church_branches_service_times_day AS ENUM (
    'sunday',
    'wednesday',
    'friday',
    'other'
);


--
-- Name: enum_church_branches_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_church_branches_status AS ENUM (
    'headquarters',
    'active',
    'planned'
);


--
-- Name: enum_footer_nav_items_link_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_footer_nav_items_link_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum_forms_confirmation_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_forms_confirmation_type AS ENUM (
    'message',
    'redirect'
);


--
-- Name: enum_giving_records_channel; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_giving_records_channel AS ENUM (
    'mpesa',
    'mixx_by_yas',
    'airtel_money',
    'card',
    'bank'
);


--
-- Name: enum_giving_records_currency; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_giving_records_currency AS ENUM (
    'TZS',
    'USD'
);


--
-- Name: enum_giving_records_frequency; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_giving_records_frequency AS ENUM (
    'one_time',
    'monthly'
);


--
-- Name: enum_giving_records_fund; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_giving_records_fund AS ENUM (
    'tithe',
    'offering',
    'missions',
    'building',
    'thanksgiving'
);


--
-- Name: enum_giving_records_provider; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_giving_records_provider AS ENUM (
    'selcom',
    'pesapal',
    'clickpesa',
    'azampay',
    'bank_transfer'
);


--
-- Name: enum_giving_records_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_giving_records_status AS ENUM (
    'pending',
    'completed',
    'failed',
    'refunded'
);


--
-- Name: enum_header_nav_items_link_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_header_nav_items_link_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum_pages_blocks_archive_populate_by; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_blocks_archive_populate_by AS ENUM (
    'collection',
    'selection'
);


--
-- Name: enum_pages_blocks_archive_relation_to; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_blocks_archive_relation_to AS ENUM (
    'posts'
);


--
-- Name: enum_pages_blocks_content_columns_link_appearance; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_blocks_content_columns_link_appearance AS ENUM (
    'default',
    'outline'
);


--
-- Name: enum_pages_blocks_content_columns_link_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_blocks_content_columns_link_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum_pages_blocks_content_columns_size; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_blocks_content_columns_size AS ENUM (
    'oneThird',
    'half',
    'twoThirds',
    'full'
);


--
-- Name: enum_pages_blocks_cta_links_link_appearance; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_blocks_cta_links_link_appearance AS ENUM (
    'default',
    'outline'
);


--
-- Name: enum_pages_blocks_cta_links_link_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_blocks_cta_links_link_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum_pages_hero_links_link_appearance; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_hero_links_link_appearance AS ENUM (
    'default',
    'outline'
);


--
-- Name: enum_pages_hero_links_link_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_hero_links_link_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum_pages_hero_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_hero_type AS ENUM (
    'none',
    'highImpact',
    'mediumImpact',
    'lowImpact'
);


--
-- Name: enum_pages_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_pages_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum_payload_folders_folder_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_payload_folders_folder_type AS ENUM (
    'media'
);


--
-- Name: enum_payload_jobs_log_state; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_payload_jobs_log_state AS ENUM (
    'failed',
    'succeeded'
);


--
-- Name: enum_payload_jobs_log_task_slug; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_payload_jobs_log_task_slug AS ENUM (
    'inline',
    'schedulePublish'
);


--
-- Name: enum_payload_jobs_task_slug; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_payload_jobs_task_slug AS ENUM (
    'inline',
    'schedulePublish'
);


--
-- Name: enum_posts_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_posts_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum_prayer_requests_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_prayer_requests_status AS ENUM (
    'new',
    'prayed',
    'archived'
);


--
-- Name: enum_redirects_to_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_redirects_to_type AS ENUM (
    'reference',
    'custom'
);


--
-- Name: enum_sermons_language; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_sermons_language AS ENUM (
    'en',
    'sw',
    'bilingual'
);


--
-- Name: enum_sermons_topics; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_sermons_topics AS ENUM (
    'faith',
    'prayer',
    'family',
    'healing',
    'stewardship',
    'worship',
    'leadership'
);


--
-- Name: enum_testimonies_moderation_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_testimonies_moderation_status AS ENUM (
    'pending',
    'approved',
    'rejected'
);


--
-- Name: enum_users_role; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.enum_users_role AS ENUM (
    'admin',
    'editor',
    'author'
);


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _pages_v; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v (
    id integer NOT NULL,
    parent_id integer,
    version_title character varying,
    version_hero_type public.enum__pages_v_version_hero_type DEFAULT 'lowImpact'::public.enum__pages_v_version_hero_type,
    version_hero_rich_text jsonb,
    version_hero_media_id integer,
    version_published_at timestamp(3) with time zone,
    version_generate_slug boolean DEFAULT true,
    version_slug character varying,
    version_updated_at timestamp(3) with time zone,
    version_created_at timestamp(3) with time zone,
    version__status public.enum__pages_v_version_status DEFAULT 'draft'::public.enum__pages_v_version_status,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    snapshot boolean,
    published_locale public.enum__pages_v_published_locale,
    latest boolean,
    autosave boolean
);


--
-- Name: _pages_v_blocks_archive; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_blocks_archive (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    intro_content jsonb,
    populate_by public.enum__pages_v_blocks_archive_populate_by DEFAULT 'collection'::public.enum__pages_v_blocks_archive_populate_by,
    relation_to public.enum__pages_v_blocks_archive_relation_to DEFAULT 'posts'::public.enum__pages_v_blocks_archive_relation_to,
    "limit" numeric DEFAULT 10,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_archive_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_archive_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_archive_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_archive_id_seq OWNED BY public._pages_v_blocks_archive.id;


--
-- Name: _pages_v_blocks_content; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_blocks_content (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_content_columns; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_blocks_content_columns (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    size public.enum__pages_v_blocks_content_columns_size DEFAULT 'oneThird'::public.enum__pages_v_blocks_content_columns_size,
    rich_text jsonb,
    enable_link boolean,
    link_type public.enum__pages_v_blocks_content_columns_link_type DEFAULT 'reference'::public.enum__pages_v_blocks_content_columns_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum__pages_v_blocks_content_columns_link_appearance DEFAULT 'default'::public.enum__pages_v_blocks_content_columns_link_appearance,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_content_columns_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_content_columns_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_content_columns_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_content_columns_id_seq OWNED BY public._pages_v_blocks_content_columns.id;


--
-- Name: _pages_v_blocks_content_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_content_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_content_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_content_id_seq OWNED BY public._pages_v_blocks_content.id;


--
-- Name: _pages_v_blocks_cta; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_blocks_cta (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    rich_text jsonb,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_cta_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_cta_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_cta_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_cta_id_seq OWNED BY public._pages_v_blocks_cta.id;


--
-- Name: _pages_v_blocks_cta_links; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_blocks_cta_links (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    link_type public.enum__pages_v_blocks_cta_links_link_type DEFAULT 'reference'::public.enum__pages_v_blocks_cta_links_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum__pages_v_blocks_cta_links_link_appearance DEFAULT 'default'::public.enum__pages_v_blocks_cta_links_link_appearance,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_cta_links_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_cta_links_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_cta_links_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_cta_links_id_seq OWNED BY public._pages_v_blocks_cta_links.id;


--
-- Name: _pages_v_blocks_form_block; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_blocks_form_block (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    form_id integer,
    enable_intro boolean,
    intro_content jsonb,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_form_block_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_form_block_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_form_block_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_form_block_id_seq OWNED BY public._pages_v_blocks_form_block.id;


--
-- Name: _pages_v_blocks_media_block; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_blocks_media_block (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    media_id integer,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_media_block_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_media_block_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_media_block_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_media_block_id_seq OWNED BY public._pages_v_blocks_media_block.id;


--
-- Name: _pages_v_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_id_seq OWNED BY public._pages_v.id;


--
-- Name: _pages_v_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_locales (
    version_meta_title character varying,
    version_meta_image_id integer,
    version_meta_description character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: _pages_v_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_locales_id_seq OWNED BY public._pages_v_locales.id;


--
-- Name: _pages_v_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer,
    categories_id integer
);


--
-- Name: _pages_v_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_rels_id_seq OWNED BY public._pages_v_rels.id;


--
-- Name: _pages_v_version_hero_links; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._pages_v_version_hero_links (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    link_type public.enum__pages_v_version_hero_links_link_type DEFAULT 'reference'::public.enum__pages_v_version_hero_links_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum__pages_v_version_hero_links_link_appearance DEFAULT 'default'::public.enum__pages_v_version_hero_links_link_appearance,
    _uuid character varying
);


--
-- Name: _pages_v_version_hero_links_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._pages_v_version_hero_links_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_version_hero_links_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._pages_v_version_hero_links_id_seq OWNED BY public._pages_v_version_hero_links.id;


--
-- Name: _posts_v; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._posts_v (
    id integer NOT NULL,
    parent_id integer,
    version_title character varying,
    version_hero_image_id integer,
    version_content jsonb,
    version_published_at timestamp(3) with time zone,
    version_generate_slug boolean DEFAULT true,
    version_slug character varying,
    version_updated_at timestamp(3) with time zone,
    version_created_at timestamp(3) with time zone,
    version__status public.enum__posts_v_version_status DEFAULT 'draft'::public.enum__posts_v_version_status,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    snapshot boolean,
    published_locale public.enum__posts_v_published_locale,
    latest boolean,
    autosave boolean
);


--
-- Name: _posts_v_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._posts_v_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _posts_v_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._posts_v_id_seq OWNED BY public._posts_v.id;


--
-- Name: _posts_v_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._posts_v_locales (
    version_meta_title character varying,
    version_meta_image_id integer,
    version_meta_description character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: _posts_v_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._posts_v_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _posts_v_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._posts_v_locales_id_seq OWNED BY public._posts_v_locales.id;


--
-- Name: _posts_v_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._posts_v_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    posts_id integer,
    categories_id integer,
    users_id integer
);


--
-- Name: _posts_v_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._posts_v_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _posts_v_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._posts_v_rels_id_seq OWNED BY public._posts_v_rels.id;


--
-- Name: _posts_v_version_populated_authors; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._posts_v_version_populated_authors (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    _uuid character varying,
    name character varying
);


--
-- Name: _posts_v_version_populated_authors_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public._posts_v_version_populated_authors_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _posts_v_version_populated_authors_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public._posts_v_version_populated_authors_id_seq OWNED BY public._posts_v_version_populated_authors.id;


--
-- Name: announcements; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.announcements (
    id integer NOT NULL,
    priority public.enum_announcements_priority DEFAULT 'normal'::public.enum_announcements_priority,
    branch_id integer,
    publish_at timestamp(3) with time zone,
    expires_at timestamp(3) with time zone,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: announcements_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.announcements_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: announcements_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.announcements_id_seq OWNED BY public.announcements.id;


--
-- Name: announcements_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.announcements_locales (
    title character varying NOT NULL,
    body jsonb NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: announcements_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.announcements_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: announcements_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.announcements_locales_id_seq OWNED BY public.announcements_locales.id;


--
-- Name: categories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.categories (
    id integer NOT NULL,
    title character varying NOT NULL,
    generate_slug boolean DEFAULT true,
    slug character varying NOT NULL,
    parent_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: categories_breadcrumbs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.categories_breadcrumbs (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _locale public._locales NOT NULL,
    id character varying NOT NULL,
    doc_id integer,
    url character varying,
    label character varying
);


--
-- Name: categories_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.categories_id_seq OWNED BY public.categories.id;


--
-- Name: church_branches; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_branches (
    id integer NOT NULL,
    slug character varying NOT NULL,
    status public.enum_church_branches_status DEFAULT 'active'::public.enum_church_branches_status NOT NULL,
    city character varying NOT NULL,
    google_maps_url character varying,
    google_maps_embed_url character varying,
    campus_pastor character varying,
    phone character varying,
    whatsapp character varying,
    email character varying,
    hero_image_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: church_branches_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_branches_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_branches_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_branches_id_seq OWNED BY public.church_branches.id;


--
-- Name: church_branches_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_branches_locales (
    name character varying NOT NULL,
    address character varying NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: church_branches_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_branches_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_branches_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_branches_locales_id_seq OWNED BY public.church_branches_locales.id;


--
-- Name: church_branches_service_times; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_branches_service_times (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    day public.enum_church_branches_service_times_day NOT NULL,
    "time" character varying NOT NULL
);


--
-- Name: church_branches_service_times_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_branches_service_times_locales (
    label character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: church_branches_service_times_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_branches_service_times_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_branches_service_times_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_branches_service_times_locales_id_seq OWNED BY public.church_branches_service_times_locales.id;


--
-- Name: church_settings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings (
    id integer NOT NULL,
    church_name character varying DEFAULT 'Success of Christ Church (Success Chapel)'::character varying NOT NULL,
    pastor_welcome_pastor_name character varying DEFAULT 'Rev. Dr. Sako Mayrick'::character varying,
    pastor_welcome_welcome_video_url character varying,
    pastor_welcome_pastor_photo_id integer,
    livestream_youtube_channel_url character varying DEFAULT 'https://www.youtube.com/@rev.dr.sakomayrick4464'::character varying,
    livestream_youtube_channel_id character varying,
    livestream_is_live_now boolean DEFAULT false,
    livestream_live_stream_url character varying,
    bank_transfer_details_bank_name character varying,
    bank_transfer_details_account_name character varying DEFAULT 'Success of Christ Church'::character varying,
    bank_transfer_details_account_number character varying,
    bank_transfer_details_swift_code character varying,
    bank_transfer_details_branch_name character varying,
    social_links_facebook character varying,
    social_links_instagram character varying,
    social_links_youtube character varying DEFAULT 'https://www.youtube.com/@rev.dr.sakomayrick4464'::character varying,
    social_links_whatsapp character varying,
    social_links_tiktok character varying,
    primary_contact_phone character varying,
    primary_contact_whatsapp_number character varying,
    primary_contact_email character varying,
    primary_contact_address character varying DEFAULT 'Nzinje Zuzu, Dodoma, Tanzania'::character varying,
    updated_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone
);


--
-- Name: church_settings_giving_projects; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_giving_projects (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL
);


--
-- Name: church_settings_giving_projects_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_giving_projects_locales (
    title character varying NOT NULL,
    description character varying NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: church_settings_giving_projects_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_settings_giving_projects_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_settings_giving_projects_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_settings_giving_projects_locales_id_seq OWNED BY public.church_settings_giving_projects_locales.id;


--
-- Name: church_settings_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_settings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_settings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_settings_id_seq OWNED BY public.church_settings.id;


--
-- Name: church_settings_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_locales (
    tagline character varying DEFAULT '"All things are possible by faith" — Luke 9:23'::character varying,
    pastor_welcome_greeting_heading character varying DEFAULT 'Welcome Home to Success Chapel'::character varying,
    pastor_welcome_greeting_text jsonb,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL,
    registration_info character varying DEFAULT 'Registered under CAP. 337 (Reg. No. 22292) · Member of CPCT'::character varying,
    about_story character varying,
    vision_text character varying,
    mission_text character varying,
    community_overview character varying,
    legal_status_summary character varying,
    pastor_welcome_greeting_summary character varying
);


--
-- Name: church_settings_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_settings_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_settings_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_settings_locales_id_seq OWNED BY public.church_settings_locales.id;


--
-- Name: church_settings_ministry_objectives; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_ministry_objectives (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL
);


--
-- Name: church_settings_ministry_objectives_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_ministry_objectives_locales (
    objective character varying NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: church_settings_ministry_objectives_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_settings_ministry_objectives_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_settings_ministry_objectives_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_settings_ministry_objectives_locales_id_seq OWNED BY public.church_settings_ministry_objectives_locales.id;


--
-- Name: church_settings_pillars_of_faith; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_pillars_of_faith (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    scripture character varying NOT NULL
);


--
-- Name: church_settings_pillars_of_faith_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_pillars_of_faith_locales (
    title character varying NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: church_settings_pillars_of_faith_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_settings_pillars_of_faith_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_settings_pillars_of_faith_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_settings_pillars_of_faith_locales_id_seq OWNED BY public.church_settings_pillars_of_faith_locales.id;


--
-- Name: church_settings_statement_of_faith; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_statement_of_faith (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL
);


--
-- Name: church_settings_statement_of_faith_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.church_settings_statement_of_faith_locales (
    heading character varying NOT NULL,
    body character varying NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: church_settings_statement_of_faith_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.church_settings_statement_of_faith_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: church_settings_statement_of_faith_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.church_settings_statement_of_faith_locales_id_seq OWNED BY public.church_settings_statement_of_faith_locales.id;


--
-- Name: events; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.events (
    id integer NOT NULL,
    slug character varying NOT NULL,
    start_date timestamp(3) with time zone NOT NULL,
    end_date timestamp(3) with time zone,
    branch_id integer,
    cover_image_id integer,
    registration_url character varying,
    is_featured boolean DEFAULT true,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: events_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.events_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: events_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.events_id_seq OWNED BY public.events.id;


--
-- Name: events_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.events_locales (
    title character varying NOT NULL,
    location_text character varying,
    description jsonb,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: events_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.events_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: events_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.events_locales_id_seq OWNED BY public.events_locales.id;


--
-- Name: footer; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.footer (
    id integer NOT NULL,
    updated_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone
);


--
-- Name: footer_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.footer_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: footer_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.footer_id_seq OWNED BY public.footer.id;


--
-- Name: footer_nav_items; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.footer_nav_items (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    link_type public.enum_footer_nav_items_link_type DEFAULT 'reference'::public.enum_footer_nav_items_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying NOT NULL,
    _locale public._locales NOT NULL
);


--
-- Name: footer_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.footer_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer,
    locale public._locales
);


--
-- Name: footer_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.footer_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: footer_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.footer_rels_id_seq OWNED BY public.footer_rels.id;


--
-- Name: form_submissions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.form_submissions (
    id integer NOT NULL,
    form_id integer NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: form_submissions_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.form_submissions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: form_submissions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.form_submissions_id_seq OWNED BY public.form_submissions.id;


--
-- Name: form_submissions_submission_data; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.form_submissions_submission_data (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    field character varying NOT NULL,
    value character varying NOT NULL
);


--
-- Name: forms; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms (
    id integer NOT NULL,
    title character varying NOT NULL,
    confirmation_type public.enum_forms_confirmation_type DEFAULT 'message'::public.enum_forms_confirmation_type,
    redirect_url character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: forms_blocks_checkbox; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_checkbox (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    width numeric,
    required boolean,
    default_value boolean,
    block_name character varying
);


--
-- Name: forms_blocks_checkbox_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_checkbox_locales (
    label character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_checkbox_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_checkbox_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_checkbox_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_checkbox_locales_id_seq OWNED BY public.forms_blocks_checkbox_locales.id;


--
-- Name: forms_blocks_country; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_country (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    width numeric,
    required boolean,
    block_name character varying
);


--
-- Name: forms_blocks_country_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_country_locales (
    label character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_country_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_country_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_country_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_country_locales_id_seq OWNED BY public.forms_blocks_country_locales.id;


--
-- Name: forms_blocks_email; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_email (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    width numeric,
    required boolean,
    block_name character varying
);


--
-- Name: forms_blocks_email_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_email_locales (
    label character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_email_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_email_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_email_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_email_locales_id_seq OWNED BY public.forms_blocks_email_locales.id;


--
-- Name: forms_blocks_message; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_message (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    block_name character varying
);


--
-- Name: forms_blocks_message_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_message_locales (
    message jsonb,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_message_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_message_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_message_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_message_locales_id_seq OWNED BY public.forms_blocks_message_locales.id;


--
-- Name: forms_blocks_number; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_number (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    width numeric,
    default_value numeric,
    required boolean,
    block_name character varying
);


--
-- Name: forms_blocks_number_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_number_locales (
    label character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_number_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_number_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_number_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_number_locales_id_seq OWNED BY public.forms_blocks_number_locales.id;


--
-- Name: forms_blocks_select; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_select (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    width numeric,
    placeholder character varying,
    required boolean,
    block_name character varying
);


--
-- Name: forms_blocks_select_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_select_locales (
    label character varying,
    default_value character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_select_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_select_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_select_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_select_locales_id_seq OWNED BY public.forms_blocks_select_locales.id;


--
-- Name: forms_blocks_select_options; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_select_options (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    value character varying NOT NULL
);


--
-- Name: forms_blocks_select_options_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_select_options_locales (
    label character varying NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_select_options_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_select_options_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_select_options_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_select_options_locales_id_seq OWNED BY public.forms_blocks_select_options_locales.id;


--
-- Name: forms_blocks_state; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_state (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    width numeric,
    required boolean,
    block_name character varying
);


--
-- Name: forms_blocks_state_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_state_locales (
    label character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_state_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_state_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_state_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_state_locales_id_seq OWNED BY public.forms_blocks_state_locales.id;


--
-- Name: forms_blocks_text; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_text (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    width numeric,
    required boolean,
    block_name character varying
);


--
-- Name: forms_blocks_text_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_text_locales (
    label character varying,
    default_value character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_text_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_text_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_text_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_text_locales_id_seq OWNED BY public.forms_blocks_text_locales.id;


--
-- Name: forms_blocks_textarea; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_textarea (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    width numeric,
    required boolean,
    block_name character varying
);


--
-- Name: forms_blocks_textarea_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_blocks_textarea_locales (
    label character varying,
    default_value character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_blocks_textarea_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_blocks_textarea_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_blocks_textarea_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_blocks_textarea_locales_id_seq OWNED BY public.forms_blocks_textarea_locales.id;


--
-- Name: forms_emails; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_emails (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    email_to character varying,
    cc character varying,
    bcc character varying,
    reply_to character varying,
    email_from character varying
);


--
-- Name: forms_emails_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_emails_locales (
    subject character varying DEFAULT 'You''ve received a new message.'::character varying NOT NULL,
    message jsonb,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: forms_emails_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_emails_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_emails_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_emails_locales_id_seq OWNED BY public.forms_emails_locales.id;


--
-- Name: forms_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_id_seq OWNED BY public.forms.id;


--
-- Name: forms_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forms_locales (
    submit_button_label character varying,
    confirmation_message jsonb,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: forms_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.forms_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: forms_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.forms_locales_id_seq OWNED BY public.forms_locales.id;


--
-- Name: giving_records; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.giving_records (
    id integer NOT NULL,
    reference character varying NOT NULL,
    provider public.enum_giving_records_provider NOT NULL,
    channel public.enum_giving_records_channel NOT NULL,
    amount numeric NOT NULL,
    currency public.enum_giving_records_currency DEFAULT 'TZS'::public.enum_giving_records_currency NOT NULL,
    frequency public.enum_giving_records_frequency DEFAULT 'one_time'::public.enum_giving_records_frequency,
    fund public.enum_giving_records_fund DEFAULT 'tithe'::public.enum_giving_records_fund,
    donor_name character varying,
    donor_phone character varying,
    donor_email character varying,
    status public.enum_giving_records_status DEFAULT 'pending'::public.enum_giving_records_status NOT NULL,
    raw_webhook_payload jsonb,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: giving_records_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.giving_records_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: giving_records_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.giving_records_id_seq OWNED BY public.giving_records.id;


--
-- Name: header; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.header (
    id integer NOT NULL,
    updated_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone
);


--
-- Name: header_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.header_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: header_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.header_id_seq OWNED BY public.header.id;


--
-- Name: header_nav_items; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.header_nav_items (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    link_type public.enum_header_nav_items_link_type DEFAULT 'reference'::public.enum_header_nav_items_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying NOT NULL,
    _locale public._locales NOT NULL
);


--
-- Name: header_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.header_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer,
    locale public._locales
);


--
-- Name: header_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.header_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: header_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.header_rels_id_seq OWNED BY public.header_rels.id;


--
-- Name: media; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.media (
    id integer NOT NULL,
    alt character varying,
    caption jsonb,
    folder_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    url character varying,
    thumbnail_u_r_l character varying,
    filename character varying,
    mime_type character varying,
    filesize numeric,
    width numeric,
    height numeric,
    focal_x numeric,
    focal_y numeric,
    sizes_thumbnail_url character varying,
    sizes_thumbnail_width numeric,
    sizes_thumbnail_height numeric,
    sizes_thumbnail_mime_type character varying,
    sizes_thumbnail_filesize numeric,
    sizes_thumbnail_filename character varying,
    sizes_square_url character varying,
    sizes_square_width numeric,
    sizes_square_height numeric,
    sizes_square_mime_type character varying,
    sizes_square_filesize numeric,
    sizes_square_filename character varying,
    sizes_small_url character varying,
    sizes_small_width numeric,
    sizes_small_height numeric,
    sizes_small_mime_type character varying,
    sizes_small_filesize numeric,
    sizes_small_filename character varying,
    sizes_medium_url character varying,
    sizes_medium_width numeric,
    sizes_medium_height numeric,
    sizes_medium_mime_type character varying,
    sizes_medium_filesize numeric,
    sizes_medium_filename character varying,
    sizes_large_url character varying,
    sizes_large_width numeric,
    sizes_large_height numeric,
    sizes_large_mime_type character varying,
    sizes_large_filesize numeric,
    sizes_large_filename character varying,
    sizes_xlarge_url character varying,
    sizes_xlarge_width numeric,
    sizes_xlarge_height numeric,
    sizes_xlarge_mime_type character varying,
    sizes_xlarge_filesize numeric,
    sizes_xlarge_filename character varying,
    sizes_og_url character varying,
    sizes_og_width numeric,
    sizes_og_height numeric,
    sizes_og_mime_type character varying,
    sizes_og_filesize numeric,
    sizes_og_filename character varying
);


--
-- Name: media_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.media_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: media_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.media_id_seq OWNED BY public.media.id;


--
-- Name: ministries; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ministries (
    id integer NOT NULL,
    slug character varying NOT NULL,
    leader_name character varying,
    cover_image_id integer,
    sort_order numeric DEFAULT 0,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: ministries_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.ministries_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: ministries_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.ministries_id_seq OWNED BY public.ministries.id;


--
-- Name: ministries_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ministries_locales (
    name character varying NOT NULL,
    short_summary character varying,
    description jsonb,
    meeting_schedule character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: ministries_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.ministries_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: ministries_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.ministries_locales_id_seq OWNED BY public.ministries_locales.id;


--
-- Name: pages; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages (
    id integer NOT NULL,
    title character varying,
    hero_type public.enum_pages_hero_type DEFAULT 'lowImpact'::public.enum_pages_hero_type,
    hero_rich_text jsonb,
    hero_media_id integer,
    published_at timestamp(3) with time zone,
    generate_slug boolean DEFAULT true,
    slug character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    _status public.enum_pages_status DEFAULT 'draft'::public.enum_pages_status
);


--
-- Name: pages_blocks_archive; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_blocks_archive (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    intro_content jsonb,
    populate_by public.enum_pages_blocks_archive_populate_by DEFAULT 'collection'::public.enum_pages_blocks_archive_populate_by,
    relation_to public.enum_pages_blocks_archive_relation_to DEFAULT 'posts'::public.enum_pages_blocks_archive_relation_to,
    "limit" numeric DEFAULT 10,
    block_name character varying
);


--
-- Name: pages_blocks_content; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_blocks_content (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    block_name character varying
);


--
-- Name: pages_blocks_content_columns; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_blocks_content_columns (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    size public.enum_pages_blocks_content_columns_size DEFAULT 'oneThird'::public.enum_pages_blocks_content_columns_size,
    rich_text jsonb,
    enable_link boolean,
    link_type public.enum_pages_blocks_content_columns_link_type DEFAULT 'reference'::public.enum_pages_blocks_content_columns_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum_pages_blocks_content_columns_link_appearance DEFAULT 'default'::public.enum_pages_blocks_content_columns_link_appearance
);


--
-- Name: pages_blocks_cta; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_blocks_cta (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    rich_text jsonb,
    block_name character varying
);


--
-- Name: pages_blocks_cta_links; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_blocks_cta_links (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    link_type public.enum_pages_blocks_cta_links_link_type DEFAULT 'reference'::public.enum_pages_blocks_cta_links_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum_pages_blocks_cta_links_link_appearance DEFAULT 'default'::public.enum_pages_blocks_cta_links_link_appearance
);


--
-- Name: pages_blocks_form_block; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_blocks_form_block (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    form_id integer,
    enable_intro boolean,
    intro_content jsonb,
    block_name character varying
);


--
-- Name: pages_blocks_media_block; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_blocks_media_block (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    media_id integer,
    block_name character varying
);


--
-- Name: pages_hero_links; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_hero_links (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    link_type public.enum_pages_hero_links_link_type DEFAULT 'reference'::public.enum_pages_hero_links_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum_pages_hero_links_link_appearance DEFAULT 'default'::public.enum_pages_hero_links_link_appearance
);


--
-- Name: pages_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.pages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: pages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.pages_id_seq OWNED BY public.pages.id;


--
-- Name: pages_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_locales (
    meta_title character varying,
    meta_image_id integer,
    meta_description character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: pages_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.pages_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: pages_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.pages_locales_id_seq OWNED BY public.pages_locales.id;


--
-- Name: pages_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pages_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer,
    categories_id integer
);


--
-- Name: pages_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.pages_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: pages_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.pages_rels_id_seq OWNED BY public.pages_rels.id;


--
-- Name: payload_folders; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_folders (
    id integer NOT NULL,
    name character varying NOT NULL,
    folder_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: payload_folders_folder_type; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_folders_folder_type (
    "order" integer NOT NULL,
    parent_id integer NOT NULL,
    value public.enum_payload_folders_folder_type,
    id integer NOT NULL
);


--
-- Name: payload_folders_folder_type_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_folders_folder_type_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_folders_folder_type_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_folders_folder_type_id_seq OWNED BY public.payload_folders_folder_type.id;


--
-- Name: payload_folders_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_folders_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_folders_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_folders_id_seq OWNED BY public.payload_folders.id;


--
-- Name: payload_jobs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_jobs (
    id integer NOT NULL,
    input jsonb,
    completed_at timestamp(3) with time zone,
    total_tried numeric DEFAULT 0,
    has_error boolean DEFAULT false,
    error jsonb,
    task_slug public.enum_payload_jobs_task_slug,
    queue character varying DEFAULT 'default'::character varying,
    wait_until timestamp(3) with time zone,
    processing boolean DEFAULT false,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: payload_jobs_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_jobs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_jobs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_jobs_id_seq OWNED BY public.payload_jobs.id;


--
-- Name: payload_jobs_log; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_jobs_log (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    executed_at timestamp(3) with time zone NOT NULL,
    completed_at timestamp(3) with time zone NOT NULL,
    task_slug public.enum_payload_jobs_log_task_slug NOT NULL,
    task_i_d character varying NOT NULL,
    input jsonb,
    output jsonb,
    state public.enum_payload_jobs_log_state NOT NULL,
    error jsonb
);


--
-- Name: payload_kv; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_kv (
    id integer NOT NULL,
    key character varying NOT NULL,
    data jsonb NOT NULL
);


--
-- Name: payload_kv_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_kv_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_kv_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_kv_id_seq OWNED BY public.payload_kv.id;


--
-- Name: payload_locked_documents; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_locked_documents (
    id integer NOT NULL,
    global_slug character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: payload_locked_documents_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_locked_documents_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_locked_documents_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_locked_documents_id_seq OWNED BY public.payload_locked_documents.id;


--
-- Name: payload_locked_documents_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_locked_documents_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer,
    media_id integer,
    categories_id integer,
    users_id integer,
    church_branches_id integer,
    sermons_id integer,
    events_id integer,
    ministries_id integer,
    announcements_id integer,
    prayer_requests_id integer,
    testimonies_id integer,
    giving_records_id integer,
    redirects_id integer,
    forms_id integer,
    form_submissions_id integer,
    search_id integer,
    payload_folders_id integer
);


--
-- Name: payload_locked_documents_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_locked_documents_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_locked_documents_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_locked_documents_rels_id_seq OWNED BY public.payload_locked_documents_rels.id;


--
-- Name: payload_migrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_migrations (
    id integer NOT NULL,
    name character varying,
    batch numeric,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: payload_migrations_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_migrations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_migrations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_migrations_id_seq OWNED BY public.payload_migrations.id;


--
-- Name: payload_preferences; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_preferences (
    id integer NOT NULL,
    key character varying,
    value jsonb,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: payload_preferences_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_preferences_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_preferences_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_preferences_id_seq OWNED BY public.payload_preferences.id;


--
-- Name: payload_preferences_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.payload_preferences_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    users_id integer
);


--
-- Name: payload_preferences_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.payload_preferences_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_preferences_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.payload_preferences_rels_id_seq OWNED BY public.payload_preferences_rels.id;


--
-- Name: posts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.posts (
    id integer NOT NULL,
    title character varying,
    hero_image_id integer,
    content jsonb,
    published_at timestamp(3) with time zone,
    generate_slug boolean DEFAULT true,
    slug character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    _status public.enum_posts_status DEFAULT 'draft'::public.enum_posts_status
);


--
-- Name: posts_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.posts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: posts_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.posts_id_seq OWNED BY public.posts.id;


--
-- Name: posts_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.posts_locales (
    meta_title character varying,
    meta_image_id integer,
    meta_description character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: posts_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.posts_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: posts_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.posts_locales_id_seq OWNED BY public.posts_locales.id;


--
-- Name: posts_populated_authors; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.posts_populated_authors (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    name character varying
);


--
-- Name: posts_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.posts_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    posts_id integer,
    categories_id integer,
    users_id integer
);


--
-- Name: posts_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.posts_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: posts_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.posts_rels_id_seq OWNED BY public.posts_rels.id;


--
-- Name: prayer_requests; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.prayer_requests (
    id integer NOT NULL,
    full_name character varying DEFAULT 'Anonymous'::character varying,
    contact_info character varying,
    request character varying NOT NULL,
    is_confidential boolean DEFAULT true,
    branch_id integer,
    status public.enum_prayer_requests_status DEFAULT 'new'::public.enum_prayer_requests_status,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: prayer_requests_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.prayer_requests_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: prayer_requests_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.prayer_requests_id_seq OWNED BY public.prayer_requests.id;


--
-- Name: radio_settings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.radio_settings (
    id integer NOT NULL,
    station_name character varying DEFAULT 'Success Online Radio'::character varying NOT NULL,
    stream_url character varying,
    online_radio_box_url character varying DEFAULT 'https://onlineradiobox.com/tz/success/'::character varying,
    is_live boolean DEFAULT true,
    android_app_url character varying,
    ios_app_url character varying,
    updated_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone
);


--
-- Name: radio_settings_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.radio_settings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: radio_settings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.radio_settings_id_seq OWNED BY public.radio_settings.id;


--
-- Name: radio_settings_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.radio_settings_locales (
    tagline character varying DEFAULT '24/7 Gospel Radio of Success of Christ Ministries'::character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: radio_settings_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.radio_settings_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: radio_settings_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.radio_settings_locales_id_seq OWNED BY public.radio_settings_locales.id;


--
-- Name: radio_settings_program_schedule; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.radio_settings_program_schedule (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    day character varying NOT NULL,
    time_range character varying NOT NULL,
    host character varying
);


--
-- Name: radio_settings_program_schedule_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.radio_settings_program_schedule_locales (
    program_name character varying NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id character varying NOT NULL
);


--
-- Name: radio_settings_program_schedule_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.radio_settings_program_schedule_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: radio_settings_program_schedule_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.radio_settings_program_schedule_locales_id_seq OWNED BY public.radio_settings_program_schedule_locales.id;


--
-- Name: redirects; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.redirects (
    id integer NOT NULL,
    "from" character varying NOT NULL,
    to_type public.enum_redirects_to_type DEFAULT 'reference'::public.enum_redirects_to_type,
    to_url character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: redirects_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.redirects_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: redirects_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.redirects_id_seq OWNED BY public.redirects.id;


--
-- Name: redirects_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.redirects_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer
);


--
-- Name: redirects_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.redirects_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: redirects_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.redirects_rels_id_seq OWNED BY public.redirects_rels.id;


--
-- Name: search; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.search (
    id integer NOT NULL,
    priority numeric,
    slug character varying,
    meta_title character varying,
    meta_description character varying,
    meta_image_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: search_categories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.search_categories (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    relation_to character varying,
    category_i_d character varying,
    title character varying
);


--
-- Name: search_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.search_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: search_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.search_id_seq OWNED BY public.search.id;


--
-- Name: search_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.search_locales (
    title character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: search_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.search_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: search_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.search_locales_id_seq OWNED BY public.search_locales.id;


--
-- Name: search_rels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.search_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    posts_id integer
);


--
-- Name: search_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.search_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: search_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.search_rels_id_seq OWNED BY public.search_rels.id;


--
-- Name: sermons; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.sermons (
    id integer NOT NULL,
    slug character varying NOT NULL,
    youtube_video_id character varying NOT NULL,
    speaker character varying DEFAULT 'Rev. Dr. Sako Mayrick'::character varying NOT NULL,
    preached_date timestamp(3) with time zone NOT NULL,
    scripture_reference character varying,
    series character varying,
    language public.enum_sermons_language DEFAULT 'bilingual'::public.enum_sermons_language,
    notes_pdf_id integer,
    audio_url character varying,
    featured boolean DEFAULT false,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    thumbnail_banner_id integer
);


--
-- Name: sermons_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.sermons_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: sermons_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.sermons_id_seq OWNED BY public.sermons.id;


--
-- Name: sermons_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.sermons_locales (
    title character varying NOT NULL,
    summary character varying,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: sermons_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.sermons_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: sermons_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.sermons_locales_id_seq OWNED BY public.sermons_locales.id;


--
-- Name: sermons_topics; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.sermons_topics (
    "order" integer NOT NULL,
    parent_id integer NOT NULL,
    value public.enum_sermons_topics,
    id integer NOT NULL
);


--
-- Name: sermons_topics_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.sermons_topics_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: sermons_topics_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.sermons_topics_id_seq OWNED BY public.sermons_topics.id;


--
-- Name: testimonies; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.testimonies (
    id integer NOT NULL,
    author_name character varying NOT NULL,
    contact_email character varying,
    moderation_status public.enum_testimonies_moderation_status DEFAULT 'pending'::public.enum_testimonies_moderation_status NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: testimonies_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.testimonies_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: testimonies_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.testimonies_id_seq OWNED BY public.testimonies.id;


--
-- Name: testimonies_locales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.testimonies_locales (
    title character varying NOT NULL,
    story character varying NOT NULL,
    id integer NOT NULL,
    _locale public._locales NOT NULL,
    _parent_id integer NOT NULL
);


--
-- Name: testimonies_locales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.testimonies_locales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: testimonies_locales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.testimonies_locales_id_seq OWNED BY public.testimonies_locales.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying NOT NULL,
    role public.enum_users_role DEFAULT 'author'::public.enum_users_role NOT NULL,
    phone character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    email character varying NOT NULL,
    reset_password_token character varying,
    reset_password_expiration timestamp(3) with time zone,
    salt character varying,
    hash character varying,
    reset_password_requested_at timestamp(3) with time zone,
    login_attempts numeric DEFAULT 0,
    lock_until timestamp(3) with time zone
);


--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: users_sessions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users_sessions (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    created_at timestamp(3) with time zone,
    expires_at timestamp(3) with time zone NOT NULL
);


--
-- Name: _pages_v id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v ALTER COLUMN id SET DEFAULT nextval('public._pages_v_id_seq'::regclass);


--
-- Name: _pages_v_blocks_archive id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_archive ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_archive_id_seq'::regclass);


--
-- Name: _pages_v_blocks_content id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_content ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_content_id_seq'::regclass);


--
-- Name: _pages_v_blocks_content_columns id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_content_columns ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_content_columns_id_seq'::regclass);


--
-- Name: _pages_v_blocks_cta id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_cta ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_cta_id_seq'::regclass);


--
-- Name: _pages_v_blocks_cta_links id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_cta_links ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_cta_links_id_seq'::regclass);


--
-- Name: _pages_v_blocks_form_block id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_form_block ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_form_block_id_seq'::regclass);


--
-- Name: _pages_v_blocks_media_block id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_media_block ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_media_block_id_seq'::regclass);


--
-- Name: _pages_v_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_locales ALTER COLUMN id SET DEFAULT nextval('public._pages_v_locales_id_seq'::regclass);


--
-- Name: _pages_v_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_rels ALTER COLUMN id SET DEFAULT nextval('public._pages_v_rels_id_seq'::regclass);


--
-- Name: _pages_v_version_hero_links id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_version_hero_links ALTER COLUMN id SET DEFAULT nextval('public._pages_v_version_hero_links_id_seq'::regclass);


--
-- Name: _posts_v id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v ALTER COLUMN id SET DEFAULT nextval('public._posts_v_id_seq'::regclass);


--
-- Name: _posts_v_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_locales ALTER COLUMN id SET DEFAULT nextval('public._posts_v_locales_id_seq'::regclass);


--
-- Name: _posts_v_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_rels ALTER COLUMN id SET DEFAULT nextval('public._posts_v_rels_id_seq'::regclass);


--
-- Name: _posts_v_version_populated_authors id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_version_populated_authors ALTER COLUMN id SET DEFAULT nextval('public._posts_v_version_populated_authors_id_seq'::regclass);


--
-- Name: announcements id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.announcements ALTER COLUMN id SET DEFAULT nextval('public.announcements_id_seq'::regclass);


--
-- Name: announcements_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.announcements_locales ALTER COLUMN id SET DEFAULT nextval('public.announcements_locales_id_seq'::regclass);


--
-- Name: categories id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categories ALTER COLUMN id SET DEFAULT nextval('public.categories_id_seq'::regclass);


--
-- Name: church_branches id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches ALTER COLUMN id SET DEFAULT nextval('public.church_branches_id_seq'::regclass);


--
-- Name: church_branches_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches_locales ALTER COLUMN id SET DEFAULT nextval('public.church_branches_locales_id_seq'::regclass);


--
-- Name: church_branches_service_times_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches_service_times_locales ALTER COLUMN id SET DEFAULT nextval('public.church_branches_service_times_locales_id_seq'::regclass);


--
-- Name: church_settings id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings ALTER COLUMN id SET DEFAULT nextval('public.church_settings_id_seq'::regclass);


--
-- Name: church_settings_giving_projects_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_giving_projects_locales ALTER COLUMN id SET DEFAULT nextval('public.church_settings_giving_projects_locales_id_seq'::regclass);


--
-- Name: church_settings_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_locales ALTER COLUMN id SET DEFAULT nextval('public.church_settings_locales_id_seq'::regclass);


--
-- Name: church_settings_ministry_objectives_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_ministry_objectives_locales ALTER COLUMN id SET DEFAULT nextval('public.church_settings_ministry_objectives_locales_id_seq'::regclass);


--
-- Name: church_settings_pillars_of_faith_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_pillars_of_faith_locales ALTER COLUMN id SET DEFAULT nextval('public.church_settings_pillars_of_faith_locales_id_seq'::regclass);


--
-- Name: church_settings_statement_of_faith_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_statement_of_faith_locales ALTER COLUMN id SET DEFAULT nextval('public.church_settings_statement_of_faith_locales_id_seq'::regclass);


--
-- Name: events id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events ALTER COLUMN id SET DEFAULT nextval('public.events_id_seq'::regclass);


--
-- Name: events_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events_locales ALTER COLUMN id SET DEFAULT nextval('public.events_locales_id_seq'::regclass);


--
-- Name: footer id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer ALTER COLUMN id SET DEFAULT nextval('public.footer_id_seq'::regclass);


--
-- Name: footer_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer_rels ALTER COLUMN id SET DEFAULT nextval('public.footer_rels_id_seq'::regclass);


--
-- Name: form_submissions id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.form_submissions ALTER COLUMN id SET DEFAULT nextval('public.form_submissions_id_seq'::regclass);


--
-- Name: forms id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms ALTER COLUMN id SET DEFAULT nextval('public.forms_id_seq'::regclass);


--
-- Name: forms_blocks_checkbox_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_checkbox_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_checkbox_locales_id_seq'::regclass);


--
-- Name: forms_blocks_country_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_country_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_country_locales_id_seq'::regclass);


--
-- Name: forms_blocks_email_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_email_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_email_locales_id_seq'::regclass);


--
-- Name: forms_blocks_message_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_message_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_message_locales_id_seq'::regclass);


--
-- Name: forms_blocks_number_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_number_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_number_locales_id_seq'::regclass);


--
-- Name: forms_blocks_select_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_select_locales_id_seq'::regclass);


--
-- Name: forms_blocks_select_options_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select_options_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_select_options_locales_id_seq'::regclass);


--
-- Name: forms_blocks_state_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_state_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_state_locales_id_seq'::regclass);


--
-- Name: forms_blocks_text_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_text_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_text_locales_id_seq'::regclass);


--
-- Name: forms_blocks_textarea_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_textarea_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_blocks_textarea_locales_id_seq'::regclass);


--
-- Name: forms_emails_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_emails_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_emails_locales_id_seq'::regclass);


--
-- Name: forms_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_locales ALTER COLUMN id SET DEFAULT nextval('public.forms_locales_id_seq'::regclass);


--
-- Name: giving_records id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.giving_records ALTER COLUMN id SET DEFAULT nextval('public.giving_records_id_seq'::regclass);


--
-- Name: header id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header ALTER COLUMN id SET DEFAULT nextval('public.header_id_seq'::regclass);


--
-- Name: header_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header_rels ALTER COLUMN id SET DEFAULT nextval('public.header_rels_id_seq'::regclass);


--
-- Name: media id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.media ALTER COLUMN id SET DEFAULT nextval('public.media_id_seq'::regclass);


--
-- Name: ministries id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ministries ALTER COLUMN id SET DEFAULT nextval('public.ministries_id_seq'::regclass);


--
-- Name: ministries_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ministries_locales ALTER COLUMN id SET DEFAULT nextval('public.ministries_locales_id_seq'::regclass);


--
-- Name: pages id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages ALTER COLUMN id SET DEFAULT nextval('public.pages_id_seq'::regclass);


--
-- Name: pages_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_locales ALTER COLUMN id SET DEFAULT nextval('public.pages_locales_id_seq'::regclass);


--
-- Name: pages_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_rels ALTER COLUMN id SET DEFAULT nextval('public.pages_rels_id_seq'::regclass);


--
-- Name: payload_folders id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_folders ALTER COLUMN id SET DEFAULT nextval('public.payload_folders_id_seq'::regclass);


--
-- Name: payload_folders_folder_type id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_folders_folder_type ALTER COLUMN id SET DEFAULT nextval('public.payload_folders_folder_type_id_seq'::regclass);


--
-- Name: payload_jobs id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_jobs ALTER COLUMN id SET DEFAULT nextval('public.payload_jobs_id_seq'::regclass);


--
-- Name: payload_kv id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_kv ALTER COLUMN id SET DEFAULT nextval('public.payload_kv_id_seq'::regclass);


--
-- Name: payload_locked_documents id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents ALTER COLUMN id SET DEFAULT nextval('public.payload_locked_documents_id_seq'::regclass);


--
-- Name: payload_locked_documents_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels ALTER COLUMN id SET DEFAULT nextval('public.payload_locked_documents_rels_id_seq'::regclass);


--
-- Name: payload_migrations id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_migrations ALTER COLUMN id SET DEFAULT nextval('public.payload_migrations_id_seq'::regclass);


--
-- Name: payload_preferences id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_preferences ALTER COLUMN id SET DEFAULT nextval('public.payload_preferences_id_seq'::regclass);


--
-- Name: payload_preferences_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_preferences_rels ALTER COLUMN id SET DEFAULT nextval('public.payload_preferences_rels_id_seq'::regclass);


--
-- Name: posts id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts ALTER COLUMN id SET DEFAULT nextval('public.posts_id_seq'::regclass);


--
-- Name: posts_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_locales ALTER COLUMN id SET DEFAULT nextval('public.posts_locales_id_seq'::regclass);


--
-- Name: posts_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_rels ALTER COLUMN id SET DEFAULT nextval('public.posts_rels_id_seq'::regclass);


--
-- Name: prayer_requests id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prayer_requests ALTER COLUMN id SET DEFAULT nextval('public.prayer_requests_id_seq'::regclass);


--
-- Name: radio_settings id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings ALTER COLUMN id SET DEFAULT nextval('public.radio_settings_id_seq'::regclass);


--
-- Name: radio_settings_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings_locales ALTER COLUMN id SET DEFAULT nextval('public.radio_settings_locales_id_seq'::regclass);


--
-- Name: radio_settings_program_schedule_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings_program_schedule_locales ALTER COLUMN id SET DEFAULT nextval('public.radio_settings_program_schedule_locales_id_seq'::regclass);


--
-- Name: redirects id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.redirects ALTER COLUMN id SET DEFAULT nextval('public.redirects_id_seq'::regclass);


--
-- Name: redirects_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.redirects_rels ALTER COLUMN id SET DEFAULT nextval('public.redirects_rels_id_seq'::regclass);


--
-- Name: search id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search ALTER COLUMN id SET DEFAULT nextval('public.search_id_seq'::regclass);


--
-- Name: search_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_locales ALTER COLUMN id SET DEFAULT nextval('public.search_locales_id_seq'::regclass);


--
-- Name: search_rels id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_rels ALTER COLUMN id SET DEFAULT nextval('public.search_rels_id_seq'::regclass);


--
-- Name: sermons id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons ALTER COLUMN id SET DEFAULT nextval('public.sermons_id_seq'::regclass);


--
-- Name: sermons_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons_locales ALTER COLUMN id SET DEFAULT nextval('public.sermons_locales_id_seq'::regclass);


--
-- Name: sermons_topics id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons_topics ALTER COLUMN id SET DEFAULT nextval('public.sermons_topics_id_seq'::regclass);


--
-- Name: testimonies id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.testimonies ALTER COLUMN id SET DEFAULT nextval('public.testimonies_id_seq'::regclass);


--
-- Name: testimonies_locales id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.testimonies_locales ALTER COLUMN id SET DEFAULT nextval('public.testimonies_locales_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: _pages_v; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v (id, parent_id, version_title, version_hero_type, version_hero_rich_text, version_hero_media_id, version_published_at, version_generate_slug, version_slug, version_updated_at, version_created_at, version__status, created_at, updated_at, snapshot, published_locale, latest, autosave) FROM stdin;
4	3	Contact	none	\N	\N	\N	f	contact	2026-12-13 04:10:06.928+00	2026-12-13 04:10:06.928+00	published	2026-12-13 04:10:06.954+00	2026-12-13 04:10:06.954+00	\N	\N	t	f
5	2	Home	highImpact	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h1", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Payload Website Template", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"type": "link", "fields": {"url": "/admin", "newTab": false, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "Visit the admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": " to begin managing this site's content. The code for this template is completely open-source and can be found ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "https://github.com/payloadcms/payload/tree/3.x/templates/website", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "on our Github", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ". ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	4	\N	f	home	2026-12-13 04:10:06.917+00	2026-12-13 04:10:06.916+00	published	2026-12-13 04:10:06.974+00	2026-12-13 04:10:06.974+00	\N	\N	t	f
\.


--
-- Data for Name: _pages_v_blocks_archive; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_blocks_archive (_order, _parent_id, _path, id, intro_content, populate_by, relation_to, "limit", _uuid, block_name) FROM stdin;
3	5	version.layout	1	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Recent posts", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The posts below are displayed in an \\"Archive\\" layout building block which is an extremely powerful way to display documents on a page. It can be auto-populated by collection or by category, or posts can be individually selected. Pagination controls will automatically appear if the number of results exceeds the number of items per page.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	collection	posts	10	6b1e1a9eb447b3b5dcad64dc	Archive Block
\.


--
-- Data for Name: _pages_v_blocks_content; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_blocks_content (_order, _parent_id, _path, id, _uuid, block_name) FROM stdin;
1	5	version.layout	4	6b1e1a9eb447b3b5dcad64da	Content Block
\.


--
-- Data for Name: _pages_v_blocks_content_columns; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_blocks_content_columns (_order, _parent_id, id, size, rich_text, enable_link, link_type, link_new_tab, link_url, link_label, link_appearance, _uuid) FROM stdin;
1	4	1	full	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Core features", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null}}	\N	reference	\N	\N	\N	default	6b1e1a9eb447b3b5dcad64d4
2	4	2	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Admin Dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Manage this site's pages and posts from the ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": false, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default	6b1e1a9eb447b3b5dcad64d5
3	4	3	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Preview", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Using versions, drafts, and preview, editors can review and share their changes before publishing them.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default	6b1e1a9eb447b3b5dcad64d6
4	4	4	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Page Builder", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Custom page builder allows you to create unique page, post, and project layouts for any type of content.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default	6b1e1a9eb447b3b5dcad64d7
5	4	5	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "SEO", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Editors have complete control over SEO data and site content directly from the ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": false, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default	6b1e1a9eb447b3b5dcad64d8
6	4	6	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Dark Mode", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Users will experience this site in their preferred color scheme and each block can be inverted.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default	6b1e1a9eb447b3b5dcad64d9
\.


--
-- Data for Name: _pages_v_blocks_cta; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_blocks_cta (_order, _parent_id, _path, id, rich_text, _uuid, block_name) FROM stdin;
4	5	version.layout	1	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This is a call to action", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This is a custom layout building block ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": false, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "configured in the admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	6b1e1a9eb447b3b5dcad64de	CTA
\.


--
-- Data for Name: _pages_v_blocks_cta_links; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_blocks_cta_links (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, link_appearance, _uuid) FROM stdin;
1	1	1	custom	\N	/posts	All posts	default	6b1e1a9eb447b3b5dcad64dd
\.


--
-- Data for Name: _pages_v_blocks_form_block; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_blocks_form_block (_order, _parent_id, _path, id, form_id, enable_intro, intro_content, _uuid, block_name) FROM stdin;
1	4	version.layout	1	1	t	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Example contact form:", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null}}	6b1e1a9eb447b3b5dcad64df	\N
\.


--
-- Data for Name: _pages_v_blocks_media_block; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_blocks_media_block (_order, _parent_id, _path, id, media_id, _uuid, block_name) FROM stdin;
2	5	version.layout	1	2	6b1e1a9eb447b3b5dcad64db	Media Block
\.


--
-- Data for Name: _pages_v_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_locales (version_meta_title, version_meta_image_id, version_meta_description, id, _locale, _parent_id) FROM stdin;
\N	\N	\N	35	en	4
\N	\N	\N	36	sw	4
Payload Website Template	4	An open-source website built with Payload and Next.js.	37	en	5
\.


--
-- Data for Name: _pages_v_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_rels (id, "order", parent_id, path, pages_id, posts_id, categories_id) FROM stdin;
\.


--
-- Data for Name: _pages_v_version_hero_links; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._pages_v_version_hero_links (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, link_appearance, _uuid) FROM stdin;
1	5	1	custom	\N	/posts	All posts	default	6b1e1a9eb447b3b5dcad64d2
2	5	2	custom	\N	/contact	Contact	outline	6b1e1a9eb447b3b5dcad64d3
\.


--
-- Data for Name: _posts_v; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._posts_v (id, parent_id, version_title, version_hero_image_id, version_content, version_published_at, version_generate_slug, version_slug, version_updated_at, version_created_at, version__status, created_at, updated_at, snapshot, published_locale, latest, autosave) FROM stdin;
4	1	Digital Horizons: A Glimpse into Tomorrow	1	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Dive into the marvels of modern innovation, where the only constant is change. A journey where pixels and data converge to craft the future.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"id": "6b1e1a9db447b3b5dcad64ba", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer:", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": " This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The Rise of AI and Machine Learning", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "We find ourselves in a transformative era where artificial intelligence (AI) stands at the forefront of technological evolution. The ripple effects of its advancements are reshaping industries at an unprecedented pace. No longer are businesses bound by the limitations of tedious, manual processes. Instead, sophisticated machines, fueled by vast amounts of historical data, are now capable of making decisions previously left to human intuition. These intelligent systems are not only optimizing operations but also pioneering innovative approaches, heralding a new age of business transformation worldwide. ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"tag": "h4", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "To demonstrate basic AI functionality, here is a javascript snippet that makes a POST request to a generic AI API in order to generate text based on a prompt. ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"id": "6b1e1a9db447b3b5dcad64bb", "code": "async function generateText(prompt) {\\n    const apiKey = 'your-api-key';\\n    const apiUrl = 'https://api.example.com/generate-text';\\n\\n    const response = await fetch(apiUrl, {\\n        method: 'POST',\\n        headers: {\\n            'Content-Type': 'application/json',\\n            'Authorization': `Bearer ${apiKey}`\\n        },\\n        body: JSON.stringify({\\n            model: 'text-generation-model',\\n            prompt: prompt,\\n            max_tokens: 50\\n        })\\n    });\\n\\n    const data = await response.json();\\n    console.log(data.choices[0].text.trim());\\n}\\n\\n// Example usage\\ngenerateText(\\"Once upon a time in a faraway land,\\");\\n", "language": "javascript", "blockName": "Generate Text", "blockType": "code"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "IoT: Connecting the World Around Us", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "In today's rapidly evolving technological landscape, the Internet of Things (IoT) stands out as a revolutionary force. From transforming our residences with smart home systems to redefining transportation through connected cars, IoT's influence is palpable in nearly every facet of our daily lives.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This technology hinges on the seamless integration of devices and systems, allowing them to communicate and collaborate effortlessly. With each connected device, we move a step closer to a world where convenience and efficiency are embedded in the very fabric of our existence. As a result, we're transitioning into an era where our surroundings intuitively respond to our needs, heralding a smarter and more interconnected global community.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9db447b3b5dcad64bc", "media": 2, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"type": "block", "fields": {"id": "6b1e1a9db447b3b5dcad64bd", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic Components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.532+00	f	digital-horizons	2026-12-13 04:10:05.977+00	2026-12-13 04:10:05.544+00	published	2026-12-13 04:10:05.995+00	2026-12-13 04:10:05.995+00	\N	\N	t	f
1	1	Digital Horizons: A Glimpse into Tomorrow	1	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Dive into the marvels of modern innovation, where the only constant is change. A journey where pixels and data converge to craft the future.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer:", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": " This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The Rise of AI and Machine Learning", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "We find ourselves in a transformative era where artificial intelligence (AI) stands at the forefront of technological evolution. The ripple effects of its advancements are reshaping industries at an unprecedented pace. No longer are businesses bound by the limitations of tedious, manual processes. Instead, sophisticated machines, fueled by vast amounts of historical data, are now capable of making decisions previously left to human intuition. These intelligent systems are not only optimizing operations but also pioneering innovative approaches, heralding a new age of business transformation worldwide. ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"tag": "h4", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "To demonstrate basic AI functionality, here is a javascript snippet that makes a POST request to a generic AI API in order to generate text based on a prompt. ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"code": "async function generateText(prompt) {\\n    const apiKey = 'your-api-key';\\n    const apiUrl = 'https://api.example.com/generate-text';\\n\\n    const response = await fetch(apiUrl, {\\n        method: 'POST',\\n        headers: {\\n            'Content-Type': 'application/json',\\n            'Authorization': `Bearer ${apiKey}`\\n        },\\n        body: JSON.stringify({\\n            model: 'text-generation-model',\\n            prompt: prompt,\\n            max_tokens: 50\\n        })\\n    });\\n\\n    const data = await response.json();\\n    console.log(data.choices[0].text.trim());\\n}\\n\\n// Example usage\\ngenerateText(\\"Once upon a time in a faraway land,\\");\\n", "language": "javascript", "blockName": "Generate Text", "blockType": "code"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "IoT: Connecting the World Around Us", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "In today's rapidly evolving technological landscape, the Internet of Things (IoT) stands out as a revolutionary force. From transforming our residences with smart home systems to redefining transportation through connected cars, IoT's influence is palpable in nearly every facet of our daily lives.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This technology hinges on the seamless integration of devices and systems, allowing them to communicate and collaborate effortlessly. With each connected device, we move a step closer to a world where convenience and efficiency are embedded in the very fabric of our existence. As a result, we're transitioning into an era where our surroundings intuitively respond to our needs, heralding a smarter and more interconnected global community.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"media": 2, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"type": "block", "fields": {"style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic Components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.532+00	f	digital-horizons	2026-12-13 04:10:05.544+00	2026-12-13 04:10:05.544+00	published	2026-12-13 04:10:05.569+00	2026-12-13 04:10:05.569+00	\N	\N	f	f
5	2	Global Gaze: Beyond the Headlines	2	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Explore the untold and overlooked. A magnified view into the corners of the world, where every story deserves its spotlight.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64c4", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer:", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": " This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null, "textFormat": 1}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The Power of Resilience: Stories of Recovery and Hope", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Throughout history, regions across the globe have faced the devastating impact of natural disasters, the turbulence of political unrest, and the challenging ripples of economic downturns. In these moments of profound crisis, an often-underestimated force emerges: the indomitable resilience of the human spirit. These aren't just tales of mere survival, but stories of communities forging bonds, uniting with a collective purpose, and demonstrating an innate ability to overcome.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64c5", "media": 3, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "From neighbors forming makeshift rescue teams during floods to entire cities rallying to rebuild after economic collapse, the essence of humanity is most evident in these acts of solidarity. As we delve into these narratives, we witness the transformative power of community spirit, where adversity becomes a catalyst for growth, unity, and a brighter, rebuilt future.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64c6", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.707+00	f	global-gaze	2026-12-13 04:10:06.19+00	2026-12-13 04:10:05.715+00	published	2026-12-13 04:10:06.211+00	2026-12-13 04:10:06.211+00	\N	\N	t	f
2	2	Global Gaze: Beyond the Headlines	2	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Explore the untold and overlooked. A magnified view into the corners of the world, where every story deserves its spotlight.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer:", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": " This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null, "textFormat": 1}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The Power of Resilience: Stories of Recovery and Hope", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Throughout history, regions across the globe have faced the devastating impact of natural disasters, the turbulence of political unrest, and the challenging ripples of economic downturns. In these moments of profound crisis, an often-underestimated force emerges: the indomitable resilience of the human spirit. These aren't just tales of mere survival, but stories of communities forging bonds, uniting with a collective purpose, and demonstrating an innate ability to overcome.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"media": 3, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "From neighbors forming makeshift rescue teams during floods to entire cities rallying to rebuild after economic collapse, the essence of humanity is most evident in these acts of solidarity. As we delve into these narratives, we witness the transformative power of community spirit, where adversity becomes a catalyst for growth, unity, and a brighter, rebuilt future.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.707+00	f	global-gaze	2026-12-13 04:10:05.716+00	2026-12-13 04:10:05.715+00	published	2026-12-13 04:10:05.724+00	2026-12-13 04:10:05.724+00	\N	\N	f	f
6	3	Dollar and Sense: The Financial Forecast	3	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64ca", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer: ", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": "This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null, "textFormat": 1}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Money isn't just currency; ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"mode": "normal", "text": "it's a language. ", "type": "text", "style": "", "detail": 0, "format": 2, "version": 1}, {"mode": "normal", "text": "Dive deep into its nuances, where strategy meets intuition in the vast sea of finance.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Money, in its essence, transcends the mere concept of coins and paper notes; it becomes a profound language that speaks of value, trust, and societal structures. Like any language, it possesses intricate nuances and subtleties that require a discerning understanding. It's in these depths where the calculated world of financial strategy collides with the raw, instinctive nature of human intuition. Just as a seasoned linguist might dissect the syntax and semantics of a sentence, a financial expert navigates the vast and tumultuous ocean of finance, guided not only by logic and data but also by gut feelings and foresight. Every transaction, investment, and financial decision becomes a dialogue in this expansive lexicon of commerce and value.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64cb", "media": 1, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Stock Market Dynamics: Bulls, Bears, and the Uncertain Middle", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The stock market is a realm of vast opportunity but also poses risks. Discover the forces that drive market trends and the strategies employed by top traders to navigate this complex ecosystem. From market analysis to understanding investor psychology, get a comprehensive insight into the world of stocks.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The stock market, often visualized as a bustling arena of numbers and ticker tapes, is as much about human behavior as it is about economics. It's a place where optimism, represented by the bullish rally, meets the caution of bearish downturns, with each vying to dictate the market's direction. But between these two extremes lies an uncertain middle ground, a zone populated by traders and investors who constantly weigh hope against fear. Successful navigation requires more than just financial acumen; it demands an understanding of collective sentiments and the ability to predict not just market movements, but also the reactions of other market participants. In this intricate dance of numbers and nerves, the most astute players are those who master both the hard data and the soft nuances of human behavior.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64cc", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.811+00	f	dollar-and-sense-the-financial-forecast	2026-12-13 04:10:06.446+00	2026-12-13 04:10:05.82+00	published	2026-12-13 04:10:06.477+00	2026-12-13 04:10:06.477+00	\N	\N	t	f
3	3	Dollar and Sense: The Financial Forecast	3	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "block", "fields": {"style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer: ", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": "This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null, "textFormat": 1}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Money isn't just currency; ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"mode": "normal", "text": "it's a language. ", "type": "text", "style": "", "detail": 0, "format": 2, "version": 1}, {"mode": "normal", "text": "Dive deep into its nuances, where strategy meets intuition in the vast sea of finance.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Money, in its essence, transcends the mere concept of coins and paper notes; it becomes a profound language that speaks of value, trust, and societal structures. Like any language, it possesses intricate nuances and subtleties that require a discerning understanding. It's in these depths where the calculated world of financial strategy collides with the raw, instinctive nature of human intuition. Just as a seasoned linguist might dissect the syntax and semantics of a sentence, a financial expert navigates the vast and tumultuous ocean of finance, guided not only by logic and data but also by gut feelings and foresight. Every transaction, investment, and financial decision becomes a dialogue in this expansive lexicon of commerce and value.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"media": 1, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Stock Market Dynamics: Bulls, Bears, and the Uncertain Middle", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The stock market is a realm of vast opportunity but also poses risks. Discover the forces that drive market trends and the strategies employed by top traders to navigate this complex ecosystem. From market analysis to understanding investor psychology, get a comprehensive insight into the world of stocks.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The stock market, often visualized as a bustling arena of numbers and ticker tapes, is as much about human behavior as it is about economics. It's a place where optimism, represented by the bullish rally, meets the caution of bearish downturns, with each vying to dictate the market's direction. But between these two extremes lies an uncertain middle ground, a zone populated by traders and investors who constantly weigh hope against fear. Successful navigation requires more than just financial acumen; it demands an understanding of collective sentiments and the ability to predict not just market movements, but also the reactions of other market participants. In this intricate dance of numbers and nerves, the most astute players are those who master both the hard data and the soft nuances of human behavior.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.811+00	f	dollar-and-sense-the-financial-forecast	2026-12-13 04:10:05.82+00	2026-12-13 04:10:05.82+00	published	2026-12-13 04:10:05.83+00	2026-12-13 04:10:05.83+00	\N	\N	f	f
\.


--
-- Data for Name: _posts_v_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._posts_v_locales (version_meta_title, version_meta_image_id, version_meta_description, id, _locale, _parent_id) FROM stdin;
Digital Horizons: A Glimpse into Tomorrow	1	Dive into the marvels of modern innovation, where the only constant is change. A journey where pixels and data converge to craft the future.	1	en	1
Global Gaze: Beyond the Headlines	2	Explore the untold and overlooked. A magnified view into the corners of the world, where every story deserves its spotlight.	2	en	2
Dollar and Sense: The Financial Forecast	3	Money isn't just currency; it's a language. Dive deep into its nuances, where strategy meets intuition in the vast sea of finance.	3	en	3
Digital Horizons: A Glimpse into Tomorrow	1	Dive into the marvels of modern innovation, where the only constant is change. A journey where pixels and data converge to craft the future.	4	en	4
Global Gaze: Beyond the Headlines	2	Explore the untold and overlooked. A magnified view into the corners of the world, where every story deserves its spotlight.	5	en	5
Dollar and Sense: The Financial Forecast	3	Money isn't just currency; it's a language. Dive deep into its nuances, where strategy meets intuition in the vast sea of finance.	6	en	6
\.


--
-- Data for Name: _posts_v_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._posts_v_rels (id, "order", parent_id, path, posts_id, categories_id, users_id) FROM stdin;
1	1	1	version.authors	\N	\N	2
2	1	2	version.authors	\N	\N	2
3	1	3	version.authors	\N	\N	2
4	1	4	version.relatedPosts	2	\N	\N
5	2	4	version.relatedPosts	3	\N	\N
6	1	4	version.authors	\N	\N	2
7	1	5	version.relatedPosts	1	\N	\N
8	2	5	version.relatedPosts	3	\N	\N
9	1	5	version.authors	\N	\N	2
10	1	6	version.relatedPosts	1	\N	\N
11	2	6	version.relatedPosts	2	\N	\N
12	1	6	version.authors	\N	\N	2
\.


--
-- Data for Name: _posts_v_version_populated_authors; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._posts_v_version_populated_authors (_order, _parent_id, id, _uuid, name) FROM stdin;
\.


--
-- Data for Name: announcements; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.announcements (id, priority, branch_id, publish_at, expires_at, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: announcements_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.announcements_locales (title, body, id, _locale, _parent_id) FROM stdin;
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.categories (id, title, generate_slug, slug, parent_id, updated_at, created_at) FROM stdin;
1	Technology	f	technology	\N	2026-12-13 04:09:59.358+00	2026-12-13 04:09:59.243+00
2	News	f	news	\N	2026-12-13 04:09:59.379+00	2026-12-13 04:09:59.252+00
3	Engineering	f	engineering	\N	2026-12-13 04:09:59.548+00	2026-12-13 04:09:59.48+00
4	Finance	f	finance	\N	2026-12-13 04:09:59.911+00	2026-12-13 04:09:59.769+00
5	Design	f	design	\N	2026-12-13 04:09:59.972+00	2026-12-13 04:09:59.808+00
6	Software	f	software	\N	2026-12-13 04:10:00.012+00	2026-12-13 04:09:59.82+00
\.


--
-- Data for Name: categories_breadcrumbs; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.categories_breadcrumbs (_order, _parent_id, _locale, id, doc_id, url, label) FROM stdin;
1	1	en	6b1e1a97b447b3b5dcad6496	1	/technology	Technology
1	2	en	6b1e1a97b447b3b5dcad6497	2	/news	News
1	3	en	6b1e1a97b447b3b5dcad6498	3	/engineering	Engineering
1	4	en	6b1e1a97b447b3b5dcad6499	4	/finance	Finance
1	5	en	6b1e1a97b447b3b5dcad649a	5	/design	Design
1	6	en	6b1e1a97b447b3b5dcad649b	6	/software	Software
\.


--
-- Data for Name: church_branches; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_branches (id, slug, status, city, google_maps_url, google_maps_embed_url, campus_pastor, phone, whatsapp, email, hero_image_id, updated_at, created_at) FROM stdin;
1	dodoma-hq	headquarters	Dodoma	\N	\N	Rev. Dr. Sako Mayrick	+255 754 000 100	\N	\N	7	2026-12-13 06:11:52.454+00	2026-12-13 06:11:52.404+00
3	expansion-2027	planned	Mbeya · Arusha · Mwanza	\N	\N	\N	\N	\N	\N	10	2026-12-13 06:11:52.594+00	2026-12-13 06:11:52.561+00
2	dar-es-salaam	active	Dar es Salaam	\N	\N	Success Chapel Pastoral Team	+255 754 000 102	\N	\N	5	2026-12-14 06:24:33.655+00	2026-12-13 06:11:52.485+00
\.


--
-- Data for Name: church_branches_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_branches_locales (name, address, id, _locale, _parent_id) FROM stdin;
Dodoma Headquarters (Nzinje Zuzu)	Nzinje Zuzu, Dodoma, Tanzania	2	en	1
Makao Makuu Dodoma (Nzinje Zuzu)	Nzinje Zuzu, Dodoma, Tanzania	3	sw	1
2027 Expansion Campuses	Planned branches in Mbeya, Arusha, and Mwanza by 2027	8	en	3
Matawi Mapya ya 2027	Matawi yanayotarajiwa Mbeya, Arusha na Mwanza kufikia 2027	9	sw	3
Dar es Salaam Branch	Majumba Sita, Opposite Airwing along Nyerere Road, Dar es Salaam	16	en	2
Tawi la Dar es Salaam	Majumba Sita, Mkabili na Airwing barabara ya Nyerere, Dar es Salaam	17	sw	2
\.


--
-- Data for Name: church_branches_service_times; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_branches_service_times (_order, _parent_id, id, day, "time") FROM stdin;
1	1	6b1e3728ab2fba2ea0fb0456	sunday	08:30 AM - 12:00 PM
2	1	6b1e3728ab2fba2ea0fb0457	wednesday	05:00 PM - 07:00 PM
3	1	6b1e3728ab2fba2ea0fb0458	friday	05:00 PM - 07:30 PM
1	2	6b1e3728ab2fba2ea0fb0459	sunday	09:00 AM - 12:00 PM
2	2	6b1e3728ab2fba2ea0fb045a	wednesday	05:30 PM - 07:00 PM
\.


--
-- Data for Name: church_branches_service_times_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_branches_service_times_locales (label, id, _locale, _parent_id) FROM stdin;
Sunday Celebration Service	4	en	6b1e3728ab2fba2ea0fb0456
Midweek Word & Prayer	5	en	6b1e3728ab2fba2ea0fb0457
Friday Worship & Breakthrough	6	en	6b1e3728ab2fba2ea0fb0458
Sunday Worship Service	17	en	6b1e3728ab2fba2ea0fb0459
Midweek Fellowship	18	en	6b1e3728ab2fba2ea0fb045a
\.


--
-- Data for Name: church_settings; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings (id, church_name, pastor_welcome_pastor_name, pastor_welcome_welcome_video_url, pastor_welcome_pastor_photo_id, livestream_youtube_channel_url, livestream_youtube_channel_id, livestream_is_live_now, livestream_live_stream_url, bank_transfer_details_bank_name, bank_transfer_details_account_name, bank_transfer_details_account_number, bank_transfer_details_swift_code, bank_transfer_details_branch_name, social_links_facebook, social_links_instagram, social_links_youtube, social_links_whatsapp, social_links_tiktok, primary_contact_phone, primary_contact_whatsapp_number, primary_contact_email, primary_contact_address, updated_at, created_at) FROM stdin;
1	Success of Christ Church (Success Chapel)	Rev. Dr. Sako Mayrick		12	https://www.youtube.com/@rev.dr.sakomayrick4464		f	https://www.youtube.com/@rev.dr.sakomayrick4464/live	CRDB Bank Tanzania (Demo)	Success of Christ Church	0150-XXXX-XXXX-00	CORUTZTZ	Dodoma Main Branch	https://facebook.com/pastorsako	https://instagram.com/pastorsako	https://www.youtube.com/@rev.dr.sakomayrick4464	https://wa.me/255754000100	https://tiktok.com/@successchapel	+255 754 000 100	+255 754 000 100	office@successchapel.or.tz	Success Chapel, Nzinje Zuzu, Dodoma, Tanzania	2026-12-14 15:24:11.876+00	2026-12-13 06:11:52.288+00
\.


--
-- Data for Name: church_settings_giving_projects; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_giving_projects (_order, _parent_id, id) FROM stdin;
1	1	6b1f8ba1d4ff8332d7b6d1e3
2	1	6b1f8ba1d4ff8332d7b6d1e4
3	1	6b1f8ba1d4ff8332d7b6d1e5
\.


--
-- Data for Name: church_settings_giving_projects_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_giving_projects_locales (title, description, id, _locale, _parent_id) FROM stdin;
100 Million to Jesus 2030 (Outreach)	Partnering with local village authorities across Tanzania and DRC to establish autonomous places of worship with local clergy, reaching 100 million people from underserved communities spiritually, emotionally, and physically.	37	en	6b1f8ba1d4ff8332d7b6d1e3
100 Million to Jesus 2030 (Outreach)	Partnering with local village authorities across Tanzania and DRC to establish autonomous places of worship with local clergy, reaching 100 million people from underserved communities spiritually, emotionally, and physically.	38	sw	6b1f8ba1d4ff8332d7b6d1e3
City of God Project 2026 & Prayer House	Developing the Ministry's 5-acre plot 12 km off Dodoma Capital City — featuring prayer rooms, a 50,000-seater Chapel & Conference Facility, 50 family recreational rooms, Bible School, Vocational Skills Training Center, Leadership Institute, and Youth Talent Center.	39	en	6b1f8ba1d4ff8332d7b6d1e4
City of God Project 2026 & Prayer House	Developing the Ministry's 5-acre plot 12 km off Dodoma Capital City — featuring prayer rooms, a 50,000-seater Chapel & Conference Facility, 50 family recreational rooms, Bible School, Vocational Skills Training Center, Leadership Institute, and Youth Talent Center.	40	sw	6b1f8ba1d4ff8332d7b6d1e4
Empower Staff & Support Missionaries	Sustaining full-time pastoral staff, counseling, and missionaries spreading the Gospel across Tanzania and around the world.	41	en	6b1f8ba1d4ff8332d7b6d1e5
Empower Staff & Support Missionaries	Sustaining full-time pastoral staff, counseling, and missionaries spreading the Gospel across Tanzania and around the world.	42	sw	6b1f8ba1d4ff8332d7b6d1e5
\.


--
-- Data for Name: church_settings_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_locales (tagline, pastor_welcome_greeting_heading, pastor_welcome_greeting_text, id, _locale, _parent_id, registration_info, about_story, vision_text, mission_text, community_overview, legal_status_summary, pastor_welcome_greeting_summary) FROM stdin;
"All things are possible by faith" — Luke 9:23	A Warm Welcome from Rev. Dr. Sako Mayrick	\N	22	en	1	Registered under CAP. 337 of the Laws of Tanzania (Reg. No. 22292) · Member of CPCT	Our Church started as a home fellowship and moved to its city headquarters in Dodoma (Nzinje Zuzu). Our church (SCC) is registered under CAP. 337 of the Laws of Tanzania by the Ministry of Home Affairs with registration number 22292 and is a member institution of the Council of Pentecostal Churches of Tanzania (CPCT). The governance of the church is comprised of the Registered Board of Trustees of Success of Christ Ministries and the local Church Board that oversees church finances and administration.	The vision of the church is to raise a family of inclusive believers who are empowered to know Jesus in person and prosper spiritually, financially, and in health to the glory of God (3 John 1:2).	To raise members of the body of Christ with abilities and capabilities to hear the voice of God for sustainable success in every area of life — helping people experience Christ rather than man-made religion, so they grow strong in Christ and take the Christ experience to the world.	Christ never guaranteed us a smooth ride to heaven; there may be tough times of pain or crisis, yet you do not have to walk it alone. Our pastoral staff and volunteers are here to support you with both prayer support and face-to-face ministry, building self-governing churches and loving communities across Tanzania and the nations.	Success of Christ Church (Success Chapel) is established and registered as a religious, voluntary, non-political, and charitable non-profit organization under CAP. 337 of the Laws of Tanzania (Registration No. 22292), in perpetual existence and affiliated with the Council of Pentecostal Churches of Tanzania (CPCT).	From the moment you walk through the doors of Success Chapel, you are welcomed into a safe, loving family where people from all walks of life experience Christ, uplifting worship, and a relevant Word for everyday life.
"Yote yanawezekana kwake aaminiye" — Luka 9:23	Karibu Nyumbani — Ujumbe wa Rev. Dr. Sako Mayrick	\N	23	sw	1	Imesajiliwa chini ya Sheria ya Tanzania CAP. 337 (Usajili Na. 22292) · Mwanachama wa CPCT	Kanisa letu lilianza kama ushirika wa nyumbani na kuhamia Makao Makuu huko Nzinje Zuzu, Dodoma. Success of Christ Church (SCC) limesajiliwa chini ya CAP. 337 (Usajili Na. 22292) na ni mwanachama wa CPCT, likiongozwa na Bodi ya Wadhamini na Bodi ya Kanisa.	Maono ya kanisa ni kulea familia ya waamini jumuishi wanaomjua Yesu binafsi na kufanikiwa kiroho, kifedha na kiafya kwa utukufu wa Mungu (3 Yohana 1:2).	Kuwajenga waamini wenye uwezo wa kusikia sauti ya Mungu kwa mafanikio endelevu katika kila eneo la maisha na kuwasaidia watu kumfahamu Kristo binafsi.	Wachungaji na watumishi wetu wako tayari kusimama nawe katika maombi, ushauri na huduma ya ana kwa ana ili usitembee peke yako katika nyakati ngumu.	Success of Christ Church (Success Chapel) is established and registered as a religious, voluntary, non-political, and charitable non-profit organization under CAP. 337 of the Laws of Tanzania (Registration No. 22292), in perpetual existence and affiliated with the Council of Pentecostal Churches of Tanzania (CPCT).	Tangu unapoingia katika milango ya Success Chapel, unakaribishwa katika familia yenye upendo, ibada yenye kuinua, na Neno la Mungu linalogusa maisha yako ya kila siku.
\.


--
-- Data for Name: church_settings_ministry_objectives; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_ministry_objectives (_order, _parent_id, id) FROM stdin;
1	1	6b1f8ba1d4ff8332d7b6d1dc
2	1	6b1f8ba1d4ff8332d7b6d1dd
3	1	6b1f8ba1d4ff8332d7b6d1de
4	1	6b1f8ba1d4ff8332d7b6d1df
5	1	6b1f8ba1d4ff8332d7b6d1e0
6	1	6b1f8ba1d4ff8332d7b6d1e1
7	1	6b1f8ba1d4ff8332d7b6d1e2
\.


--
-- Data for Name: church_settings_ministry_objectives_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_ministry_objectives_locales (objective, id, _locale, _parent_id) FROM stdin;
Promote mutual understanding, love, peace, and unity among men and women.	85	en	6b1f8ba1d4ff8332d7b6d1dc
Promote mutual understanding, love, peace, and unity among men and women.	86	sw	6b1f8ba1d4ff8332d7b6d1dc
Conduct seminars and conferences on personal development, kingdom mindset, family life, and youth empowerment.	87	en	6b1f8ba1d4ff8332d7b6d1dd
Conduct seminars and conferences on personal development, kingdom mindset, family life, and youth empowerment.	88	sw	6b1f8ba1d4ff8332d7b6d1dd
Establish and manage Vocational and Bible Schools in Tanzania.	89	en	6b1f8ba1d4ff8332d7b6d1de
Establish and manage Vocational and Bible Schools in Tanzania.	90	sw	6b1f8ba1d4ff8332d7b6d1de
Preach the Gospel across the nation via crusades, indoor prayer sessions, and autonomous places of worship.	91	en	6b1f8ba1d4ff8332d7b6d1df
Preach the Gospel across the nation via crusades, indoor prayer sessions, and autonomous places of worship.	92	sw	6b1f8ba1d4ff8332d7b6d1df
Embark on evangelical missions and outreach programs worldwide to win souls for Jesus Christ.	93	en	6b1f8ba1d4ff8332d7b6d1e0
Embark on evangelical missions and outreach programs worldwide to win souls for Jesus Christ.	94	sw	6b1f8ba1d4ff8332d7b6d1e0
Minister the Word of God in hospitals, prisons, schools, colleges, and institutions of higher learning as permitted by law.	95	en	6b1f8ba1d4ff8332d7b6d1e1
Minister the Word of God in hospitals, prisons, schools, colleges, and institutions of higher learning as permitted by law.	96	sw	6b1f8ba1d4ff8332d7b6d1e1
Visit and care for orphans and widows in their affliction — providing food, clothing, and shelter (Matthew 25:43; James 1:27; Psalm 146:9).	97	en	6b1f8ba1d4ff8332d7b6d1e2
Visit and care for orphans and widows in their affliction — providing food, clothing, and shelter (Matthew 25:43; James 1:27; Psalm 146:9).	98	sw	6b1f8ba1d4ff8332d7b6d1e2
\.


--
-- Data for Name: church_settings_pillars_of_faith; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_pillars_of_faith (_order, _parent_id, id, scripture) FROM stdin;
1	1	6b1f8ba1d4ff8332d7b6d1cc	John 1:1-5 · 2 Timothy 3:16
2	1	6b1f8ba1d4ff8332d7b6d1cd	John 3:16 · John 1:12 · Hebrews 12:14
3	1	6b1f8ba1d4ff8332d7b6d1ce	Matthew 28:18-20 · Exodus 23:25-26 · Proverbs 27:23
4	1	6b1f8ba1d4ff8332d7b6d1cf	Job 33:14-18 · Acts 2:17
5	1	6b1f8ba1d4ff8332d7b6d1d0	Matthew 18:18-19 · Matthew 6:5-18
6	1	6b1f8ba1d4ff8332d7b6d1d1	1 Thessalonians 5:23 · Hebrews 12:14 · Philippians 3:12-14
7	1	6b1f8ba1d4ff8332d7b6d1d2	Job 28:28 · Proverbs 1:7 · 1 Corinthians 1:30
8	1	6b1f8ba1d4ff8332d7b6d1d3	Genesis 2:18 · Ephesians 5:22-27
9	1	6b1f8ba1d4ff8332d7b6d1d4	Matthew 28:18 · Romans 6:4 · Acts 1:8
10	1	6b1f8ba1d4ff8332d7b6d1d5	John 6:53-54 · Matthew 26:26-29 · 1 Corinthians 11:27-28
11	1	6b1f8ba1d4ff8332d7b6d1d6	Mark 6:13 · James 5:14 · Mark 16:15-20
12	1	6b1f8ba1d4ff8332d7b6d1d7	Acts 1:11 · 1 Thessalonians 4:16-18
\.


--
-- Data for Name: church_settings_pillars_of_faith_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_pillars_of_faith_locales (title, id, _locale, _parent_id) FROM stdin;
Word of God	145	en	6b1f8ba1d4ff8332d7b6d1cc
Word of God	146	sw	6b1f8ba1d4ff8332d7b6d1cc
Salvation & Righteousness by Faith	147	en	6b1f8ba1d4ff8332d7b6d1cd
Salvation & Righteousness by Faith	148	sw	6b1f8ba1d4ff8332d7b6d1cd
Stewardship	149	en	6b1f8ba1d4ff8332d7b6d1ce
Stewardship	150	sw	6b1f8ba1d4ff8332d7b6d1ce
Dreams & Vision	151	en	6b1f8ba1d4ff8332d7b6d1cf
Dreams & Vision	152	sw	6b1f8ba1d4ff8332d7b6d1cf
Prayer	153	en	6b1f8ba1d4ff8332d7b6d1d0
Prayer	154	sw	6b1f8ba1d4ff8332d7b6d1d0
Sanctification	155	en	6b1f8ba1d4ff8332d7b6d1d1
Sanctification	156	sw	6b1f8ba1d4ff8332d7b6d1d1
Wisdom	157	en	6b1f8ba1d4ff8332d7b6d1d2
Wisdom	158	sw	6b1f8ba1d4ff8332d7b6d1d2
Marriage	159	en	6b1f8ba1d4ff8332d7b6d1d3
Marriage	160	sw	6b1f8ba1d4ff8332d7b6d1d3
Baptism	161	en	6b1f8ba1d4ff8332d7b6d1d4
Baptism	162	sw	6b1f8ba1d4ff8332d7b6d1d4
Holy Eucharist	163	en	6b1f8ba1d4ff8332d7b6d1d5
Holy Eucharist	164	sw	6b1f8ba1d4ff8332d7b6d1d5
Healings	165	en	6b1f8ba1d4ff8332d7b6d1d6
Healings	166	sw	6b1f8ba1d4ff8332d7b6d1d6
Resurrection	167	en	6b1f8ba1d4ff8332d7b6d1d7
Resurrection	168	sw	6b1f8ba1d4ff8332d7b6d1d7
\.


--
-- Data for Name: church_settings_statement_of_faith; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_statement_of_faith (_order, _parent_id, id) FROM stdin;
1	1	6b1f8ba1d4ff8332d7b6d1d8
2	1	6b1f8ba1d4ff8332d7b6d1d9
3	1	6b1f8ba1d4ff8332d7b6d1da
4	1	6b1f8ba1d4ff8332d7b6d1db
\.


--
-- Data for Name: church_settings_statement_of_faith_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.church_settings_statement_of_faith_locales (heading, body, id, _locale, _parent_id) FROM stdin;
1. The Word of God	The Scriptures of the Old and New Testaments are the inspired Word of God (2 Timothy 3:16), presenting to us the complete revelation of His will for the salvation of men and constituting the Divine and only rule of Christian faith and practice (2 Peter 1:21).	49	en	6b1f8ba1d4ff8332d7b6d1d8
1. The Word of God	The Scriptures of the Old and New Testaments are the inspired Word of God (2 Timothy 3:16), presenting to us the complete revelation of His will for the salvation of men and constituting the Divine and only rule of Christian faith and practice (2 Peter 1:21).	50	sw	6b1f8ba1d4ff8332d7b6d1d8
2. The Triune God	We believe that there is ONE living and Triune God, eternally existing in three persons: the Father, the Son, and the Holy Spirit; equal in power and in glory; and that this Triune God created, upholds, and governs all.	51	en	6b1f8ba1d4ff8332d7b6d1d9
2. The Triune God	We believe that there is ONE living and Triune God, eternally existing in three persons: the Father, the Son, and the Holy Spirit; equal in power and in glory; and that this Triune God created, upholds, and governs all.	52	sw	6b1f8ba1d4ff8332d7b6d1d9
3. Man, His Fall, Redemption and Salvation	Man is created in the likeness and image of God, but through transgression sin entered the world (Romans 5:12). Jesus Christ gave His life and shed His blood to redeem and restore man to God (1 John 3:8). Salvation is the gift of God by grace through faith in Jesus Christ (Ephesians 2:8).	53	en	6b1f8ba1d4ff8332d7b6d1da
3. Man, His Fall, Redemption and Salvation	Man is created in the likeness and image of God, but through transgression sin entered the world (Romans 5:12). Jesus Christ gave His life and shed His blood to redeem and restore man to God (1 John 3:8). Salvation is the gift of God by grace through faith in Jesus Christ (Ephesians 2:8).	54	sw	6b1f8ba1d4ff8332d7b6d1da
4. The Church & The Great Commission	It is the responsibility of every church member to share the Good News with those whom God brings into contact, establishing loving, Spirit-empowered churches and bringing the Christ experience to every nation, tribe, and tongue (Revelation 5:9).	55	en	6b1f8ba1d4ff8332d7b6d1db
4. The Church & The Great Commission	It is the responsibility of every church member to share the Good News with those whom God brings into contact, establishing loving, Spirit-empowered churches and bringing the Christ experience to every nation, tribe, and tongue (Revelation 5:9).	56	sw	6b1f8ba1d4ff8332d7b6d1db
\.


--
-- Data for Name: events; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.events (id, slug, start_date, end_date, branch_id, cover_image_id, registration_url, is_featured, updated_at, created_at) FROM stdin;
1	sunday-celebration-dodoma	2026-12-17 06:11:52.934+00	\N	1	5	\N	t	2026-12-13 06:11:52.976+00	2026-12-13 06:11:52.944+00
2	midweek-faith-clinic	2026-12-20 06:11:52.934+00	\N	1	10	\N	t	2026-12-13 06:11:53.144+00	2026-12-13 06:11:53.015+00
3	youth-worship-summit	2026-12-27 06:11:52.934+00	\N	1	8	\N	t	2026-12-13 06:11:53.248+00	2026-12-13 06:11:53.198+00
4	community-outreach-dodoma	2027-01-03 06:33:33.323+00	\N	1	11	\N	t	2026-12-13 06:33:33.416+00	2026-12-13 06:33:33.378+00
5	morning-star-prayer	2026-12-15 21:45:38.351+00	\N	\N	\N	\N	t	2026-12-13 21:45:38.396+00	2026-12-13 21:45:38.362+00
6	healing-schools-mon-fri	2026-12-18 21:45:38.351+00	\N	\N	\N	\N	t	2026-12-13 21:45:38.435+00	2026-12-13 21:45:38.415+00
7	success-youth-series-saturday	2026-12-19 21:45:38.351+00	\N	\N	\N	\N	t	2026-12-13 21:45:38.481+00	2026-12-13 21:45:38.467+00
\.


--
-- Data for Name: events_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.events_locales (title, location_text, description, id, _locale, _parent_id) FROM stdin;
Sunday Celebration & Anointing Service	Success Chapel HQ, Nzinje Zuzu, Dodoma	\N	2	en	1
Ibada Kuu ya Jumapili na Upako	Makao Makuu Success Chapel, Nzinje Zuzu, Dodoma	\N	3	sw	1
Wednesday Word & Prayer Clinic	Dodoma HQ & Dar es Salaam Branch	\N	5	en	2
Ibada ya Jumatano — Neno na Maombi	Makao Makuu Dodoma & Tawi la Dar es Salaam	\N	6	sw	2
Dodoma Youth Worship & Leadership Summit	Success Chapel Main Hall, Nzinje Zuzu	\N	8	en	3
Kongamano la Vijana la Sifa na Uongozi	Ukumbi Mkuu Success Chapel, Nzinje Zuzu	\N	9	sw	3
Nzinje Zuzu Community Outreach & Shared Meal	Success Chapel Grounds, Nzinje Zuzu, Dodoma	\N	11	en	4
Huduma ya Jamii na Chakula cha Pamoja — Nzinje Zuzu	Viwanja vya Success Chapel, Nzinje Zuzu, Dodoma	\N	12	sw	4
Morning Star Prayer (Mon–Fri, 6:00–6:30 AM)	Success Chapel HQ & Online Radio	\N	14	en	5
Maombi ya Morning Star (Jumatatu–Ijumaa, 6:00–6:30 Asubuhi)	Makao Makuu Success Chapel & Redio	\N	15	sw	5
Healing Schools (Monday & Friday, 5:00–6:30 PM)	Success Chapel Main Sanctuary, Nzinje Zuzu, Dodoma	\N	17	en	6
Shule za Uponyaji (Jumatatu na Ijumaa, 11:00–12:30 Jioni)	Kanisa Kuu Success Chapel, Nzinje Zuzu, Dodoma	\N	18	sw	6
Success Youth Series (Every Saturday, 3:00–5:00 PM)	Success Chapel Youth Hall, Dodoma	\N	20	en	7
Mfululizo wa Vijana — Success Youth Series (Kila Jumamosi)	Ukumbi wa Vijana Success Chapel, Dodoma	\N	21	sw	7
\.


--
-- Data for Name: footer; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.footer (id, updated_at, created_at) FROM stdin;
1	2026-12-13 04:09:55.693+00	2026-12-13 04:09:55.693+00
\.


--
-- Data for Name: footer_nav_items; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.footer_nav_items (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, _locale) FROM stdin;
1	1	6b1f8ba1d4ff8332d7b6d1bc	custom	\N	/#visit	Plan Your Visit	en
2	1	6b1f8ba1d4ff8332d7b6d1bd	custom	\N	/about	About Us & Statement of Faith	en
3	1	6b1f8ba1d4ff8332d7b6d1be	custom	\N	/sermons	Sermon Archive	en
4	1	6b1f8ba1d4ff8332d7b6d1bf	custom	\N	/events	Events Calendar	en
5	1	6b1f8ba1d4ff8332d7b6d1c0	custom	\N	/radio	Success Online Radio	en
6	1	6b1f8ba1d4ff8332d7b6d1c1	custom	\N	/community	Community, Prayer & Care	en
7	1	6b1f8ba1d4ff8332d7b6d1c2	custom	\N	/give	Online Giving & Projects	en
8	1	6b1f8ba1d4ff8332d7b6d1c3	custom	\N	/#connect	Contact & Prayer Requests	en
1	1	6b1f8ba1d4ff8332d7b6d1c4	custom	\N	/?lang=sw#visit	Panga Kutembelea	sw
2	1	6b1f8ba1d4ff8332d7b6d1c5	custom	\N	/about?lang=sw	Kuhusu Sisi & Tamko la Imani	sw
3	1	6b1f8ba1d4ff8332d7b6d1c6	custom	\N	/sermons?lang=sw	Maktaba ya Mahubiri	sw
4	1	6b1f8ba1d4ff8332d7b6d1c7	custom	\N	/events?lang=sw	Kalenda ya Matukio	sw
5	1	6b1f8ba1d4ff8332d7b6d1c8	custom	\N	/radio?lang=sw	Success Online Radio	sw
6	1	6b1f8ba1d4ff8332d7b6d1c9	custom	\N	/community?lang=sw	Jamii, Maombi na Huduma	sw
7	1	6b1f8ba1d4ff8332d7b6d1ca	custom	\N	/give?lang=sw	Utoaji na Miradi	sw
8	1	6b1f8ba1d4ff8332d7b6d1cb	custom	\N	/?lang=sw#connect	Wasiliana & Maombi	sw
\.


--
-- Data for Name: footer_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.footer_rels (id, "order", parent_id, path, pages_id, posts_id, locale) FROM stdin;
\.


--
-- Data for Name: form_submissions; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.form_submissions (id, form_id, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: form_submissions_submission_data; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.form_submissions_submission_data (_order, _parent_id, id, field, value) FROM stdin;
\.


--
-- Data for Name: forms; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms (id, title, confirmation_type, redirect_url, updated_at, created_at) FROM stdin;
1	Contact Form	message	\N	2023-01-12 21:47:41.374+00	2023-01-12 21:47:41.374+00
\.


--
-- Data for Name: forms_blocks_checkbox; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_checkbox (_order, _parent_id, _path, id, name, width, required, default_value, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_checkbox_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_checkbox_locales (label, id, _locale, _parent_id) FROM stdin;
\.


--
-- Data for Name: forms_blocks_country; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_country (_order, _parent_id, _path, id, name, width, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_country_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_country_locales (label, id, _locale, _parent_id) FROM stdin;
\.


--
-- Data for Name: forms_blocks_email; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_email (_order, _parent_id, _path, id, name, width, required, block_name) FROM stdin;
2	1	fields	6b1e1a9eb447b3b5dcad64ce	email	100	t	email
\.


--
-- Data for Name: forms_blocks_email_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_email_locales (label, id, _locale, _parent_id) FROM stdin;
Email	1	en	6b1e1a9eb447b3b5dcad64ce
\.


--
-- Data for Name: forms_blocks_message; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_message (_order, _parent_id, _path, id, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_message_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_message_locales (message, id, _locale, _parent_id) FROM stdin;
\.


--
-- Data for Name: forms_blocks_number; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_number (_order, _parent_id, _path, id, name, width, default_value, required, block_name) FROM stdin;
3	1	fields	6b1e1a9eb447b3b5dcad64cf	phone	100	\N	f	phone
\.


--
-- Data for Name: forms_blocks_number_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_number_locales (label, id, _locale, _parent_id) FROM stdin;
Phone	1	en	6b1e1a9eb447b3b5dcad64cf
\.


--
-- Data for Name: forms_blocks_select; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_select (_order, _parent_id, _path, id, name, width, placeholder, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_select_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_select_locales (label, default_value, id, _locale, _parent_id) FROM stdin;
\.


--
-- Data for Name: forms_blocks_select_options; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_select_options (_order, _parent_id, id, value) FROM stdin;
\.


--
-- Data for Name: forms_blocks_select_options_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_select_options_locales (label, id, _locale, _parent_id) FROM stdin;
\.


--
-- Data for Name: forms_blocks_state; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_state (_order, _parent_id, _path, id, name, width, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_state_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_state_locales (label, id, _locale, _parent_id) FROM stdin;
\.


--
-- Data for Name: forms_blocks_text; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_text (_order, _parent_id, _path, id, name, width, required, block_name) FROM stdin;
1	1	fields	6b1e1a9eb447b3b5dcad64cd	full-name	100	t	full-name
\.


--
-- Data for Name: forms_blocks_text_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_text_locales (label, default_value, id, _locale, _parent_id) FROM stdin;
Full Name	\N	1	en	6b1e1a9eb447b3b5dcad64cd
\.


--
-- Data for Name: forms_blocks_textarea; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_textarea (_order, _parent_id, _path, id, name, width, required, block_name) FROM stdin;
4	1	fields	6b1e1a9eb447b3b5dcad64d0	message	100	t	message
\.


--
-- Data for Name: forms_blocks_textarea_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_blocks_textarea_locales (label, default_value, id, _locale, _parent_id) FROM stdin;
Message	\N	1	en	6b1e1a9eb447b3b5dcad64d0
\.


--
-- Data for Name: forms_emails; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_emails (_order, _parent_id, id, email_to, cc, bcc, reply_to, email_from) FROM stdin;
1	1	6b1e1a9eb447b3b5dcad64d1	{{email}}	\N	\N	\N	"Payload" <demo@payloadcms.com>
\.


--
-- Data for Name: forms_emails_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_emails_locales (subject, message, id, _locale, _parent_id) FROM stdin;
You've received a new message.	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Your contact form submission was successfully received.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	1	en	6b1e1a9eb447b3b5dcad64d1
\.


--
-- Data for Name: forms_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.forms_locales (submit_button_label, confirmation_message, id, _locale, _parent_id) FROM stdin;
Submit	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The contact form has been submitted successfully.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null}}	1	en	1
\.


--
-- Data for Name: giving_records; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.giving_records (id, reference, provider, channel, amount, currency, frequency, fund, donor_name, donor_phone, donor_email, status, raw_webhook_payload, updated_at, created_at) FROM stdin;
1	SCC-1797157682871-7429	selcom	mpesa	50000	TZS	one_time	tithe	Test Member	+255754000999		pending	\N	2026-12-13 10:28:02.897+00	2026-12-13 10:28:02.894+00
\.


--
-- Data for Name: header; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.header (id, updated_at, created_at) FROM stdin;
1	2026-12-13 04:09:55.673+00	2026-12-13 04:09:55.673+00
\.


--
-- Data for Name: header_nav_items; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.header_nav_items (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, _locale) FROM stdin;
1	1	6b1f8ba1d4ff8332d7b6d1ac	custom	\N	/	Home	en
2	1	6b1f8ba1d4ff8332d7b6d1ad	custom	\N	/about	About Us	en
3	1	6b1f8ba1d4ff8332d7b6d1ae	custom	\N	/sermons	Sermons	en
4	1	6b1f8ba1d4ff8332d7b6d1af	custom	\N	/events	Events	en
5	1	6b1f8ba1d4ff8332d7b6d1b0	custom	\N	/radio	Radio	en
6	1	6b1f8ba1d4ff8332d7b6d1b1	custom	\N	/community	Community	en
7	1	6b1f8ba1d4ff8332d7b6d1b2	custom	\N	/give	Give	en
8	1	6b1f8ba1d4ff8332d7b6d1b3	custom	\N	/#connect	Contact	en
1	1	6b1f8ba1d4ff8332d7b6d1b4	custom	\N	/?lang=sw	Nyumbani	sw
2	1	6b1f8ba1d4ff8332d7b6d1b5	custom	\N	/about?lang=sw	Kuhusu Sisi	sw
3	1	6b1f8ba1d4ff8332d7b6d1b6	custom	\N	/sermons?lang=sw	Mahubiri	sw
4	1	6b1f8ba1d4ff8332d7b6d1b7	custom	\N	/events?lang=sw	Matukio	sw
5	1	6b1f8ba1d4ff8332d7b6d1b8	custom	\N	/radio?lang=sw	Redio	sw
6	1	6b1f8ba1d4ff8332d7b6d1b9	custom	\N	/community?lang=sw	Jamii	sw
7	1	6b1f8ba1d4ff8332d7b6d1ba	custom	\N	/give?lang=sw	Toa Sadaka	sw
8	1	6b1f8ba1d4ff8332d7b6d1bb	custom	\N	/?lang=sw#connect	Wasiliana	sw
\.


--
-- Data for Name: header_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.header_rels (id, "order", parent_id, path, pages_id, posts_id, locale) FROM stdin;
\.


--
-- Data for Name: media; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.media (id, alt, caption, folder_id, updated_at, created_at, url, thumbnail_u_r_l, filename, mime_type, filesize, width, height, focal_x, focal_y, sizes_thumbnail_url, sizes_thumbnail_width, sizes_thumbnail_height, sizes_thumbnail_mime_type, sizes_thumbnail_filesize, sizes_thumbnail_filename, sizes_square_url, sizes_square_width, sizes_square_height, sizes_square_mime_type, sizes_square_filesize, sizes_square_filename, sizes_small_url, sizes_small_width, sizes_small_height, sizes_small_mime_type, sizes_small_filesize, sizes_small_filename, sizes_medium_url, sizes_medium_width, sizes_medium_height, sizes_medium_mime_type, sizes_medium_filesize, sizes_medium_filename, sizes_large_url, sizes_large_width, sizes_large_height, sizes_large_mime_type, sizes_large_filesize, sizes_large_filename, sizes_xlarge_url, sizes_xlarge_width, sizes_xlarge_height, sizes_xlarge_mime_type, sizes_xlarge_filesize, sizes_xlarge_filename, sizes_og_url, sizes_og_width, sizes_og_height, sizes_og_mime_type, sizes_og_filesize, sizes_og_filename) FROM stdin;
1	Curving abstract shapes with an orange and blue gradient	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Photo by ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "https://unsplash.com/@kirp", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "Andrew Kliatskyi", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": " on Unsplash.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	\N	2026-12-13 04:10:05.086+00	2026-12-13 04:10:05.086+00	/api/media/file/image-post1.webp	\N	image-post1.webp	image/webp	15924	1920	1080	50	50	/api/media/file/image-post1-300x169.webp	300	169	image/webp	1532	image-post1-300x169.webp	/api/media/file/image-post1-500x500.webp	500	500	image/webp	3792	image-post1-500x500.webp	/api/media/file/image-post1-600x338.webp	600	338	image/webp	3622	image-post1-600x338.webp	/api/media/file/image-post1-900x506.webp	900	506	image/webp	5936	image-post1-900x506.webp	/api/media/file/image-post1-1400x788.webp	1400	788	image/webp	10210	image-post1-1400x788.webp	/api/media/file/image-post1-1920x1080.webp	1920	1080	image/webp	15924	image-post1-1920x1080.webp	/api/media/file/image-post1-1200x630.webp	1200	630	image/webp	8114	image-post1-1200x630.webp
2	Curving abstract shapes with an orange and blue gradient	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Photo by ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "https://unsplash.com/@kirp", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "Andrew Kliatskyi", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": " on Unsplash.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	\N	2026-12-13 04:10:05.097+00	2026-12-13 04:10:05.097+00	/api/media/file/image-post2.webp	\N	image-post2.webp	image/webp	22332	1920	1080	50	50	/api/media/file/image-post2-300x169.webp	300	169	image/webp	2282	image-post2-300x169.webp	/api/media/file/image-post2-500x500.webp	500	500	image/webp	4952	image-post2-500x500.webp	/api/media/file/image-post2-600x338.webp	600	338	image/webp	5066	image-post2-600x338.webp	/api/media/file/image-post2-900x506.webp	900	506	image/webp	8036	image-post2-900x506.webp	/api/media/file/image-post2-1400x788.webp	1400	788	image/webp	13880	image-post2-1400x788.webp	/api/media/file/image-post2-1920x1080.webp	1920	1080	image/webp	22332	image-post2-1920x1080.webp	/api/media/file/image-post2-1200x630.webp	1200	630	image/webp	11010	image-post2-1200x630.webp
3	Curving abstract shapes with an orange and blue gradient	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Photo by ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "https://unsplash.com/@kirp", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "Andrew Kliatskyi", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": " on Unsplash.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	\N	2026-12-13 04:10:05.11+00	2026-12-13 04:10:05.11+00	/api/media/file/image-post3.webp	\N	image-post3.webp	image/webp	14662	1920	1080	50	50	/api/media/file/image-post3-300x169.webp	300	169	image/webp	1214	image-post3-300x169.webp	/api/media/file/image-post3-500x500.webp	500	500	image/webp	2732	image-post3-500x500.webp	/api/media/file/image-post3-600x338.webp	600	338	image/webp	3018	image-post3-600x338.webp	/api/media/file/image-post3-900x506.webp	900	506	image/webp	5010	image-post3-900x506.webp	/api/media/file/image-post3-1400x788.webp	1400	788	image/webp	9070	image-post3-1400x788.webp	/api/media/file/image-post3-1920x1080.webp	1920	1080	image/webp	14662	image-post3-1920x1080.webp	/api/media/file/image-post3-1200x630.webp	1200	630	image/webp	6950	image-post3-1200x630.webp
4	Straight metallic shapes with a blue gradient	\N	\N	2026-12-13 04:10:05.504+00	2026-12-13 04:10:05.504+00	/api/media/file/image-hero1.webp	\N	image-hero1.webp	image/webp	49432	3200	1800	50	50	/api/media/file/image-hero1-300x169.webp	300	169	image/webp	2546	image-hero1-300x169.webp	/api/media/file/image-hero1-500x500.webp	500	500	image/webp	4810	image-hero1-500x500.webp	/api/media/file/image-hero1-600x338.webp	600	338	image/webp	5750	image-hero1-600x338.webp	/api/media/file/image-hero1-900x506.webp	900	506	image/webp	9402	image-hero1-900x506.webp	/api/media/file/image-hero1-1400x788.webp	1400	788	image/webp	16492	image-hero1-1400x788.webp	/api/media/file/image-hero1-1920x1080.webp	1920	1080	image/webp	24346	image-hero1-1920x1080.webp	/api/media/file/image-hero1-1200x630.webp	1200	630	image/webp	12846	image-hero1-1200x630.webp
5	Success Chapel Dodoma Worship Service	\N	\N	2026-12-13 06:11:49.75+00	2026-12-13 06:11:49.749+00	/api/media/file/hero-worship.jpg	\N	hero-worship.jpg	image/jpeg	896252	1344	756	50	50	/api/media/file/hero-worship-300x169.jpg	300	169	image/jpeg	16634	hero-worship-300x169.jpg	/api/media/file/hero-worship-500x500.jpg	500	500	image/jpeg	63224	hero-worship-500x500.jpg	/api/media/file/hero-worship-600x338.jpg	600	338	image/jpeg	55030	hero-worship-600x338.jpg	/api/media/file/hero-worship-900x506.jpg	900	506	image/jpeg	108930	hero-worship-900x506.jpg	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	/api/media/file/hero-worship-1200x630.jpg	1200	630	image/jpeg	164830	hero-worship-1200x630.jpg
6	Senior Pastor Welcome Portrait - Success Chapel	\N	\N	2026-12-13 06:11:50.264+00	2026-12-13 06:11:50.263+00	/api/media/file/pastor-welcome.jpg	\N	pastor-welcome.jpg	image/jpeg	586474	1152	864	50	50	/api/media/file/pastor-welcome-300x225.jpg	300	225	image/jpeg	15137	pastor-welcome-300x225.jpg	/api/media/file/pastor-welcome-500x500.jpg	500	500	image/jpeg	37107	pastor-welcome-500x500.jpg	/api/media/file/pastor-welcome-600x450.jpg	600	450	image/jpeg	41619	pastor-welcome-600x450.jpg	/api/media/file/pastor-welcome-900x675.jpg	900	675	image/jpeg	76279	pastor-welcome-900x675.jpg	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	/api/media/file/pastor-welcome-1200x630.jpg	1200	630	image/jpeg	85252	pastor-welcome-1200x630.jpg
7	Success Chapel Headquarters Nzinje Zuzu Dodoma	\N	\N	2026-12-13 06:11:50.747+00	2026-12-13 06:11:50.747+00	/api/media/file/campus-dodoma.jpg	\N	campus-dodoma.jpg	image/jpeg	1008980	1344	756	50	50	/api/media/file/campus-dodoma-300x169.jpg	300	169	image/jpeg	17067	campus-dodoma-300x169.jpg	/api/media/file/campus-dodoma-500x500.jpg	500	500	image/jpeg	64667	campus-dodoma-500x500.jpg	/api/media/file/campus-dodoma-600x338.jpg	600	338	image/jpeg	61339	campus-dodoma-600x338.jpg	/api/media/file/campus-dodoma-900x506.jpg	900	506	image/jpeg	129075	campus-dodoma-900x506.jpg	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	/api/media/file/campus-dodoma-1200x630.jpg	1200	630	image/jpeg	201828	campus-dodoma-1200x630.jpg
8	Success Chapel Youth Fellowship Tanzania	\N	\N	2026-12-13 06:11:51.257+00	2026-12-13 06:11:51.257+00	/api/media/file/ministry-youth.jpg	\N	ministry-youth.jpg	image/jpeg	711251	1152	864	50	50	/api/media/file/ministry-youth-300x225.jpg	300	225	image/jpeg	17740	ministry-youth-300x225.jpg	/api/media/file/ministry-youth-500x500.jpg	500	500	image/jpeg	46058	ministry-youth-500x500.jpg	/api/media/file/ministry-youth-600x450.jpg	600	450	image/jpeg	53659	ministry-youth-600x450.jpg	/api/media/file/ministry-youth-900x675.jpg	900	675	image/jpeg	103645	ministry-youth-900x675.jpg	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	/api/media/file/ministry-youth-1200x630.jpg	1200	630	image/jpeg	124934	ministry-youth-1200x630.jpg
9	Success Chapel Children Church Sunday School	\N	\N	2026-12-13 06:11:51.761+00	2026-12-13 06:11:51.761+00	/api/media/file/ministry-children.jpg	\N	ministry-children.jpg	image/jpeg	712302	1152	864	50	50	/api/media/file/ministry-children-300x225.jpg	300	225	image/jpeg	16884	ministry-children-300x225.jpg	/api/media/file/ministry-children-500x500.jpg	500	500	image/jpeg	48924	ministry-children-500x500.jpg	/api/media/file/ministry-children-600x450.jpg	600	450	image/jpeg	52853	ministry-children-600x450.jpg	/api/media/file/ministry-children-900x675.jpg	900	675	image/jpeg	102697	ministry-children-900x675.jpg	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	/api/media/file/ministry-children-1200x630.jpg	1200	630	image/jpeg	122689	ministry-children-1200x630.jpg
10	Success Chapel Adult Bible Fellowship Dodoma	\N	\N	2026-12-13 06:11:52.254+00	2026-12-13 06:11:52.254+00	/api/media/file/ministry-fellowship.jpg	\N	ministry-fellowship.jpg	image/jpeg	765927	1152	864	50	50	/api/media/file/ministry-fellowship-300x225.jpg	300	225	image/jpeg	18801	ministry-fellowship-300x225.jpg	/api/media/file/ministry-fellowship-500x500.jpg	500	500	image/jpeg	54225	ministry-fellowship-500x500.jpg	/api/media/file/ministry-fellowship-600x450.jpg	600	450	image/jpeg	59775	ministry-fellowship-600x450.jpg	/api/media/file/ministry-fellowship-900x675.jpg	900	675	image/jpeg	118342	ministry-fellowship-900x675.jpg	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	/api/media/file/ministry-fellowship-1200x630.jpg	1200	630	image/jpeg	134990	ministry-fellowship-1200x630.jpg
11	Success Chapel Community Outreach Dodoma	\N	\N	2026-12-13 06:33:33.059+00	2026-12-13 06:33:33.056+00	/api/media/file/event-outreach.jpg	\N	event-outreach.jpg	image/jpeg	1174096	1344	756	50	50	/api/media/file/event-outreach-300x169.jpg	300	169	image/jpeg	19594	event-outreach-300x169.jpg	/api/media/file/event-outreach-500x500.jpg	500	500	image/jpeg	82766	event-outreach-500x500.jpg	/api/media/file/event-outreach-600x338.jpg	600	338	image/jpeg	73164	event-outreach-600x338.jpg	/api/media/file/event-outreach-900x506.jpg	900	506	image/jpeg	157236	event-outreach-900x506.jpg	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	/api/media/file/event-outreach-1200x630.jpg	1200	630	image/jpeg	239670	event-outreach-1200x630.jpg
12	Rev. Dr. Sako Mayrick — Senior Pastor, Success Chapel	\N	\N	2026-12-14 15:24:11.525+00	2026-12-14 15:24:11.523+00	/api/media/file/rev-dr-sako-mayrick.jpg	\N	rev-dr-sako-mayrick.jpg	image/jpeg	132489	932	700	50	50	/api/media/file/rev-dr-sako-mayrick-300x225.jpg	300	225	image/jpeg	16217	rev-dr-sako-mayrick-300x225.jpg	/api/media/file/rev-dr-sako-mayrick-500x500.jpg	500	500	image/jpeg	38771	rev-dr-sako-mayrick-500x500.jpg	/api/media/file/rev-dr-sako-mayrick-600x451.jpg	600	451	image/jpeg	44319	rev-dr-sako-mayrick-600x451.jpg	/api/media/file/rev-dr-sako-mayrick-900x676.jpg	900	676	image/jpeg	78819	rev-dr-sako-mayrick-900x676.jpg	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	/api/media/file/rev-dr-sako-mayrick-1200x630.jpg	1200	630	image/jpeg	84225	rev-dr-sako-mayrick-1200x630.jpg
\.


--
-- Data for Name: ministries; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.ministries (id, slug, leader_name, cover_image_id, sort_order, updated_at, created_at) FROM stdin;
1	adults	\N	10	1	2026-12-13 06:11:52.657+00	2026-12-13 06:11:52.626+00
2	youth	\N	8	2	2026-12-13 06:11:52.71+00	2026-12-13 06:11:52.682+00
3	children	\N	9	3	2026-12-13 06:11:52.756+00	2026-12-13 06:11:52.735+00
4	women	\N	5	4	2026-12-13 06:11:52.796+00	2026-12-13 06:11:52.776+00
5	men	\N	7	5	2026-12-13 06:11:52.831+00	2026-12-13 06:11:52.812+00
\.


--
-- Data for Name: ministries_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.ministries_locales (name, short_summary, description, meeting_schedule, id, _locale, _parent_id) FROM stdin;
Adults Ministry	Biblical discipleship, home fellowships, and purposeful community across Dodoma and Dar es Salaam.	\N	\N	2	en	1
Huduma ya Watu Wazima	Uanafunzi wa Kibiblia, ushirika wa nyumbani na jamii yenye kusudi.	\N	\N	3	sw	1
Youth Ministry	Empowering Tanzanian young adults and university students to lead with bold faith and excellence.	\N	\N	5	en	2
Huduma ya Vijana	Kuwajenga vijana kuongoza kwa imani, ubunifu na ubora.	\N	\N	6	sw	2
Children's Church	A joyful, safe Sunday School where children grow in the love and knowledge of Jesus.	\N	\N	8	en	3
Kanisa la Watoto	Shule ya Jumapili yenye furaha na usalama kwa watoto kumjua Yesu.	\N	\N	9	sw	3
Women of Faith	Prayer, mentorship, and sisterhood equipping women to thrive in family and leadership.	\N	\N	11	en	4
Huduma ya Wanawake	Maombi, malezi na umoja wa wanawake katika familia na uongozi.	\N	\N	12	sw	4
Men of Purpose	Building godly husbands, fathers, and marketplace leaders anchored in Christ.	\N	\N	14	en	5
Huduma ya Wanaume	Kujenga waume, baba na viongozi wanaomcha Mungu.	\N	\N	15	sw	5
\.


--
-- Data for Name: pages; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages (id, title, hero_type, hero_rich_text, hero_media_id, published_at, generate_slug, slug, updated_at, created_at, _status) FROM stdin;
2	Home	highImpact	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h1", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Payload Website Template", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"type": "link", "fields": {"url": "/admin", "newTab": false, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "Visit the admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": " to begin managing this site's content. The code for this template is completely open-source and can be found ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "https://github.com/payloadcms/payload/tree/3.x/templates/website", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "on our Github", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ". ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	4	\N	f	home	2026-12-13 04:10:06.917+00	2026-12-13 04:10:06.916+00	published
3	Contact	none	\N	\N	\N	f	contact	2026-12-13 04:10:06.928+00	2026-12-13 04:10:06.928+00	published
\.


--
-- Data for Name: pages_blocks_archive; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_blocks_archive (_order, _parent_id, _path, id, intro_content, populate_by, relation_to, "limit", block_name) FROM stdin;
3	2	layout	6b1e1a9eb447b3b5dcad64dc	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Recent posts", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The posts below are displayed in an \\"Archive\\" layout building block which is an extremely powerful way to display documents on a page. It can be auto-populated by collection or by category, or posts can be individually selected. Pagination controls will automatically appear if the number of results exceeds the number of items per page.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	collection	posts	10	Archive Block
\.


--
-- Data for Name: pages_blocks_content; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_blocks_content (_order, _parent_id, _path, id, block_name) FROM stdin;
1	2	layout	6b1e1a9eb447b3b5dcad64da	Content Block
\.


--
-- Data for Name: pages_blocks_content_columns; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_blocks_content_columns (_order, _parent_id, id, size, rich_text, enable_link, link_type, link_new_tab, link_url, link_label, link_appearance) FROM stdin;
1	6b1e1a9eb447b3b5dcad64da	6b1e1a9eb447b3b5dcad64d4	full	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Core features", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null}}	\N	reference	\N	\N	\N	default
2	6b1e1a9eb447b3b5dcad64da	6b1e1a9eb447b3b5dcad64d5	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Admin Dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Manage this site's pages and posts from the ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": false, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default
3	6b1e1a9eb447b3b5dcad64da	6b1e1a9eb447b3b5dcad64d6	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Preview", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Using versions, drafts, and preview, editors can review and share their changes before publishing them.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default
4	6b1e1a9eb447b3b5dcad64da	6b1e1a9eb447b3b5dcad64d7	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Page Builder", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Custom page builder allows you to create unique page, post, and project layouts for any type of content.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default
5	6b1e1a9eb447b3b5dcad64da	6b1e1a9eb447b3b5dcad64d8	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "SEO", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Editors have complete control over SEO data and site content directly from the ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": false, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default
6	6b1e1a9eb447b3b5dcad64da	6b1e1a9eb447b3b5dcad64d9	oneThird	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Dark Mode", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Users will experience this site in their preferred color scheme and each block can be inverted.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	f	reference	\N	\N	\N	default
\.


--
-- Data for Name: pages_blocks_cta; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_blocks_cta (_order, _parent_id, _path, id, rich_text, block_name) FROM stdin;
4	2	layout	6b1e1a9eb447b3b5dcad64de	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This is a call to action", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This is a custom layout building block ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": false, "linkType": "custom"}, "format": "", "indent": 0, "version": 2, "children": [{"mode": "normal", "text": "configured in the admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}	CTA
\.


--
-- Data for Name: pages_blocks_cta_links; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_blocks_cta_links (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, link_appearance) FROM stdin;
1	6b1e1a9eb447b3b5dcad64de	6b1e1a9eb447b3b5dcad64dd	custom	\N	/posts	All posts	default
\.


--
-- Data for Name: pages_blocks_form_block; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_blocks_form_block (_order, _parent_id, _path, id, form_id, enable_intro, intro_content, block_name) FROM stdin;
1	3	layout	6b1e1a9eb447b3b5dcad64df	1	t	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h3", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Example contact form:", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null}}	\N
\.


--
-- Data for Name: pages_blocks_media_block; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_blocks_media_block (_order, _parent_id, _path, id, media_id, block_name) FROM stdin;
2	2	layout	6b1e1a9eb447b3b5dcad64db	2	Media Block
\.


--
-- Data for Name: pages_hero_links; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_hero_links (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, link_appearance) FROM stdin;
1	2	6b1e1a9eb447b3b5dcad64d2	custom	\N	/posts	All posts	default
2	2	6b1e1a9eb447b3b5dcad64d3	custom	\N	/contact	Contact	outline
\.


--
-- Data for Name: pages_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_locales (meta_title, meta_image_id, meta_description, id, _locale, _parent_id) FROM stdin;
Payload Website Template	4	An open-source website built with Payload and Next.js.	3	en	2
\.


--
-- Data for Name: pages_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.pages_rels (id, "order", parent_id, path, pages_id, posts_id, categories_id) FROM stdin;
\.


--
-- Data for Name: payload_folders; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_folders (id, name, folder_id, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: payload_folders_folder_type; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_folders_folder_type ("order", parent_id, value, id) FROM stdin;
\.


--
-- Data for Name: payload_jobs; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_jobs (id, input, completed_at, total_tried, has_error, error, task_slug, queue, wait_until, processing, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: payload_jobs_log; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_jobs_log (_order, _parent_id, id, executed_at, completed_at, task_slug, task_i_d, input, output, state, error) FROM stdin;
\.


--
-- Data for Name: payload_kv; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_kv (id, key, data) FROM stdin;
\.


--
-- Data for Name: payload_locked_documents; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_locked_documents (id, global_slug, updated_at, created_at) FROM stdin;
4	\N	2026-12-13 16:22:55.044+00	2026-12-13 16:22:55.043+00
5	\N	2026-12-13 16:45:02.257+00	2026-12-13 16:45:02.256+00
\.


--
-- Data for Name: payload_locked_documents_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_locked_documents_rels (id, "order", parent_id, path, pages_id, posts_id, media_id, categories_id, users_id, church_branches_id, sermons_id, events_id, ministries_id, announcements_id, prayer_requests_id, testimonies_id, giving_records_id, redirects_id, forms_id, form_submissions_id, search_id, payload_folders_id) FROM stdin;
7	\N	4	document	\N	\N	11	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
8	\N	4	user	\N	\N	\N	\N	1	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
9	\N	5	document	\N	\N	\N	\N	\N	\N	\N	\N	5	\N	\N	\N	\N	\N	\N	\N	\N	\N
10	\N	5	user	\N	\N	\N	\N	1	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N
\.


--
-- Data for Name: payload_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_migrations (id, name, batch, updated_at, created_at) FROM stdin;
1	dev	-1	2026-12-14 15:24:11.058+00	2026-12-13 00:29:16.875+00
\.


--
-- Data for Name: payload_preferences; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_preferences (id, key, value, updated_at, created_at) FROM stdin;
2	collection-redirects	{}	2026-12-13 04:05:35.145+00	2026-12-13 04:05:35.145+00
5	global-church-settings	{"editViewType": "default"}	2026-12-13 04:05:48.985+00	2026-12-13 04:05:48.987+00
6	browse-by-folder	{}	2026-12-13 04:06:13.93+00	2026-12-13 04:06:13.93+00
8	global-footer	{"editViewType": "default"}	2026-12-13 04:06:35.616+00	2026-12-13 04:06:35.618+00
16	collection-ministries	{"limit": 10, "editViewType": "default"}	2026-12-13 19:44:53.088+00	2026-12-13 11:36:24.216+00
22	global-header	{"editViewType": "default"}	2026-12-13 19:50:44.725+00	2026-12-13 19:50:44.727+00
12	collection-pages-1	{"fields": {"layout": {"collapsed": []}, "_index-1": {"activeTab": 1}}}	2026-12-13 04:09:08.915+00	2026-12-13 04:08:18.669+00
25	collection-sermons	{"limit": 10}	2026-12-13 20:00:44.61+00	2026-12-13 20:00:44.61+00
24	collection-testimonies	{"limit": 10}	2026-12-13 20:01:53.449+00	2026-12-13 19:50:52.08+00
14	collection-posts	{"editViewType": "default"}	2026-12-13 06:16:30.115+00	2026-12-13 06:16:20.259+00
26	collection-church-branches	{}	2026-12-13 20:02:08.964+00	2026-12-13 20:02:08.963+00
15	collection-posts-3	{"fields": {"_index-1": {"activeTab": 2}}}	2026-12-13 06:16:44.822+00	2026-12-13 06:16:43.916+00
27	collection-events	{}	2026-12-13 20:02:11.29+00	2026-12-13 20:02:11.289+00
28	collection-announcements	{}	2026-12-13 20:02:13.2+00	2026-12-13 20:02:13.199+00
29	collection-ministries	{}	2026-12-13 20:02:16.056+00	2026-12-13 20:02:16.056+00
30	collection-prayer-requests	{}	2026-12-13 20:02:17.144+00	2026-12-13 20:02:17.143+00
31	collection-testimonies	{}	2026-12-13 20:02:17.949+00	2026-12-13 20:02:17.949+00
32	collection-giving-records	{}	2026-12-13 20:02:18.681+00	2026-12-13 20:02:18.681+00
33	collection-pages	{}	2026-12-13 20:02:19.527+00	2026-12-13 20:02:19.527+00
34	collection-posts	{}	2026-12-13 20:02:20.472+00	2026-12-13 20:02:20.471+00
35	collection-media	{}	2026-12-13 20:02:21.328+00	2026-12-13 20:02:21.328+00
36	collection-users	{}	2026-12-13 20:02:22.661+00	2026-12-13 20:02:22.661+00
3	collection-form-submissions	{"limit": 10}	2026-12-13 14:48:00.281+00	2026-12-13 04:05:36.251+00
21	collection-announcements	{"editViewType": "default"}	2026-12-13 20:05:57.879+00	2026-12-13 19:39:27.348+00
20	collection-church-branches	{"limit": 10, "editViewType": "default"}	2026-12-13 20:06:05.014+00	2026-12-13 19:39:23.604+00
10	collection-sermons	{"limit": 10, "editViewType": "default"}	2026-12-13 20:06:19.435+00	2026-12-13 04:07:54.237+00
17	collection-media	{"editViewType": "default"}	2026-12-13 16:22:51.516+00	2026-12-13 16:22:51.519+00
1	collection-events	{"limit": 10, "editViewType": "default"}	2026-12-13 16:23:02.424+00	2026-12-13 04:05:32.405+00
18	collection-search	{}	2026-12-13 16:42:56.082+00	2026-12-13 16:42:56.082+00
37	collection-church-branches-1	{"fields": {"_index-3": {"activeTab": 1}}}	2026-12-13 20:23:08.32+00	2026-12-13 20:20:07.217+00
7	collection-categories	{"limit": 10, "editViewType": "default"}	2026-12-13 16:43:44.857+00	2026-12-13 04:06:18.873+00
19	collection-forms	{}	2026-12-13 16:44:43.706+00	2026-12-13 16:44:43.706+00
38	collection-pages-2	{"fields": {"layout": {"collapsed": ["6b1e1a9eb447b3b5dcad64da", "6b1e1a9eb447b3b5dcad64db", "6b1e1a9eb447b3b5dcad64de"]}, "_index-1": {"activeTab": 1}}}	2026-12-13 20:24:56.191+00	2026-12-13 20:24:29.831+00
40	collection-pages-3	{"fields": {"_index-1": {"activeTab": 2}}}	2026-12-13 20:30:13.781+00	2026-12-13 20:30:12.714+00
4	collection-giving-records	{"editViewType": "default"}	2026-12-13 20:40:54.984+00	2026-12-13 04:05:38.976+00
42	collection-giving-records-1	{"fields": {"_index-2": {"activeTab": 1}}}	2026-12-13 20:48:41.378+00	2026-12-13 20:48:41.38+00
23	collection-prayer-requests	{"editViewType": "default"}	2026-12-13 20:48:52.108+00	2026-12-13 19:50:50.85+00
39	collection-church-branches-3	{"fields": {"_index-3": {"activeTab": 1}}}	2026-12-13 20:49:06.137+00	2026-12-13 20:29:13.145+00
41	collection-users	{"limit": 10, "editViewType": "default"}	2026-12-13 21:21:13.283+00	2026-12-13 20:31:06.247+00
9	nav	{"open": true, "groups": {"Globals": {"open": true}, "Collections": {"open": false}, "Church Content": {"open": false}, "Media & Ministry": {"open": false}, "Community & Giving": {"open": false}}}	2026-12-13 21:21:42.913+00	2026-12-13 04:07:52.682+00
11	collection-pages	{"limit": 10, "editViewType": "live-preview"}	2026-12-13 21:21:53.832+00	2026-12-13 04:08:14.384+00
13	locale	"en"	2026-12-14 05:23:17.645+00	2026-12-13 06:16:15.418+00
\.


--
-- Data for Name: payload_preferences_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.payload_preferences_rels (id, "order", parent_id, path, users_id) FROM stdin;
2	\N	2	user	1
5	\N	5	user	1
6	\N	6	user	1
8	\N	8	user	1
81	\N	16	user	1
83	\N	22	user	1
16	\N	12	user	1
88	\N	25	user	3
89	\N	24	user	1
20	\N	14	user	1
90	\N	26	user	3
22	\N	15	user	1
91	\N	27	user	3
92	\N	28	user	3
93	\N	29	user	3
94	\N	30	user	3
95	\N	31	user	3
96	\N	32	user	3
97	\N	33	user	3
98	\N	34	user	3
99	\N	35	user	3
100	\N	36	user	3
34	\N	3	user	1
101	\N	21	user	1
102	\N	20	user	1
103	\N	10	user	1
40	\N	17	user	1
41	\N	1	user	1
42	\N	18	user	1
107	\N	37	user	1
45	\N	7	user	1
46	\N	19	user	1
113	\N	38	user	1
119	\N	40	user	1
122	\N	4	user	1
123	\N	42	user	1
124	\N	23	user	1
125	\N	39	user	1
140	\N	41	user	1
146	\N	9	user	1
147	\N	9	user	1
149	\N	11	user	1
151	\N	13	user	1
\.


--
-- Data for Name: posts; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.posts (id, title, hero_image_id, content, published_at, generate_slug, slug, updated_at, created_at, _status) FROM stdin;
1	Digital Horizons: A Glimpse into Tomorrow	1	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Dive into the marvels of modern innovation, where the only constant is change. A journey where pixels and data converge to craft the future.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"id": "6b1e1a9db447b3b5dcad64ba", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer:", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": " This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"mode": "normal", "text": ".", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The Rise of AI and Machine Learning", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "We find ourselves in a transformative era where artificial intelligence (AI) stands at the forefront of technological evolution. The ripple effects of its advancements are reshaping industries at an unprecedented pace. No longer are businesses bound by the limitations of tedious, manual processes. Instead, sophisticated machines, fueled by vast amounts of historical data, are now capable of making decisions previously left to human intuition. These intelligent systems are not only optimizing operations but also pioneering innovative approaches, heralding a new age of business transformation worldwide. ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"tag": "h4", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "To demonstrate basic AI functionality, here is a javascript snippet that makes a POST request to a generic AI API in order to generate text based on a prompt. ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"id": "6b1e1a9db447b3b5dcad64bb", "code": "async function generateText(prompt) {\\n    const apiKey = 'your-api-key';\\n    const apiUrl = 'https://api.example.com/generate-text';\\n\\n    const response = await fetch(apiUrl, {\\n        method: 'POST',\\n        headers: {\\n            'Content-Type': 'application/json',\\n            'Authorization': `Bearer ${apiKey}`\\n        },\\n        body: JSON.stringify({\\n            model: 'text-generation-model',\\n            prompt: prompt,\\n            max_tokens: 50\\n        })\\n    });\\n\\n    const data = await response.json();\\n    console.log(data.choices[0].text.trim());\\n}\\n\\n// Example usage\\ngenerateText(\\"Once upon a time in a faraway land,\\");\\n", "language": "javascript", "blockName": "Generate Text", "blockType": "code"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "IoT: Connecting the World Around Us", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "In today's rapidly evolving technological landscape, the Internet of Things (IoT) stands out as a revolutionary force. From transforming our residences with smart home systems to redefining transportation through connected cars, IoT's influence is palpable in nearly every facet of our daily lives.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This technology hinges on the seamless integration of devices and systems, allowing them to communicate and collaborate effortlessly. With each connected device, we move a step closer to a world where convenience and efficiency are embedded in the very fabric of our existence. As a result, we're transitioning into an era where our surroundings intuitively respond to our needs, heralding a smarter and more interconnected global community.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9db447b3b5dcad64bc", "media": 2, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"type": "block", "fields": {"id": "6b1e1a9db447b3b5dcad64bd", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic Components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.532+00	f	digital-horizons	2026-12-13 04:10:05.977+00	2026-12-13 04:10:05.544+00	published
2	Global Gaze: Beyond the Headlines	2	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Explore the untold and overlooked. A magnified view into the corners of the world, where every story deserves its spotlight.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64c4", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer:", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": " This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null, "textFormat": 1}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The Power of Resilience: Stories of Recovery and Hope", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Throughout history, regions across the globe have faced the devastating impact of natural disasters, the turbulence of political unrest, and the challenging ripples of economic downturns. In these moments of profound crisis, an often-underestimated force emerges: the indomitable resilience of the human spirit. These aren't just tales of mere survival, but stories of communities forging bonds, uniting with a collective purpose, and demonstrating an innate ability to overcome.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64c5", "media": 3, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "From neighbors forming makeshift rescue teams during floods to entire cities rallying to rebuild after economic collapse, the essence of humanity is most evident in these acts of solidarity. As we delve into these narratives, we witness the transformative power of community spirit, where adversity becomes a catalyst for growth, unity, and a brighter, rebuilt future.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64c6", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.707+00	f	global-gaze	2026-12-13 04:10:06.19+00	2026-12-13 04:10:05.715+00	published
3	Dollar and Sense: The Financial Forecast	3	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64ca", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Disclaimer: ", "type": "text", "style": "", "detail": 0, "format": 1, "version": 1}, {"mode": "normal", "text": "This content is fabricated and for demonstration purposes only. To edit this post, ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"type": "link", "fields": {"url": "/admin", "newTab": true, "linkType": "custom"}, "format": "", "indent": 0, "version": 3, "children": [{"mode": "normal", "text": "navigate to the admin dashboard.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}], "direction": null, "textFormat": 1}], "direction": null}}, "blockName": "Disclaimer", "blockType": "banner"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Money isn't just currency; ", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}, {"mode": "normal", "text": "it's a language. ", "type": "text", "style": "", "detail": 0, "format": 2, "version": 1}, {"mode": "normal", "text": "Dive deep into its nuances, where strategy meets intuition in the vast sea of finance.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Money, in its essence, transcends the mere concept of coins and paper notes; it becomes a profound language that speaks of value, trust, and societal structures. Like any language, it possesses intricate nuances and subtleties that require a discerning understanding. It's in these depths where the calculated world of financial strategy collides with the raw, instinctive nature of human intuition. Just as a seasoned linguist might dissect the syntax and semantics of a sentence, a financial expert navigates the vast and tumultuous ocean of finance, guided not only by logic and data but also by gut feelings and foresight. Every transaction, investment, and financial decision becomes a dialogue in this expansive lexicon of commerce and value.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64cb", "media": 1, "blockName": "", "blockType": "mediaBlock"}, "format": "", "version": 2}, {"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "Stock Market Dynamics: Bulls, Bears, and the Uncertain Middle", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The stock market is a realm of vast opportunity but also poses risks. Discover the forces that drive market trends and the strategies employed by top traders to navigate this complex ecosystem. From market analysis to understanding investor psychology, get a comprehensive insight into the world of stocks.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "The stock market, often visualized as a bustling arena of numbers and ticker tapes, is as much about human behavior as it is about economics. It's a place where optimism, represented by the bullish rally, meets the caution of bearish downturns, with each vying to dictate the market's direction. But between these two extremes lies an uncertain middle ground, a zone populated by traders and investors who constantly weigh hope against fear. Successful navigation requires more than just financial acumen; it demands an understanding of collective sentiments and the ability to predict not just market movements, but also the reactions of other market participants. In this intricate dance of numbers and nerves, the most astute players are those who master both the hard data and the soft nuances of human behavior.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}, {"type": "block", "fields": {"id": "6b1e1a9eb447b3b5dcad64cc", "style": "info", "content": {"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This content above is completely dynamic using custom layout building blocks configured in the CMS. This can be anything you'd like from rich text and images, to highly designed, complex components.", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textFormat": 0}], "direction": null}}, "blockName": "Dynamic components", "blockType": "banner"}, "format": "", "version": 2}], "direction": null}}	2026-12-13 04:10:05.811+00	f	dollar-and-sense-the-financial-forecast	2026-12-13 04:10:06.446+00	2026-12-13 04:10:05.82+00	published
\.


--
-- Data for Name: posts_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.posts_locales (meta_title, meta_image_id, meta_description, id, _locale, _parent_id) FROM stdin;
Digital Horizons: A Glimpse into Tomorrow	1	Dive into the marvels of modern innovation, where the only constant is change. A journey where pixels and data converge to craft the future.	4	en	1
Global Gaze: Beyond the Headlines	2	Explore the untold and overlooked. A magnified view into the corners of the world, where every story deserves its spotlight.	5	en	2
Dollar and Sense: The Financial Forecast	3	Money isn't just currency; it's a language. Dive deep into its nuances, where strategy meets intuition in the vast sea of finance.	6	en	3
\.


--
-- Data for Name: posts_populated_authors; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.posts_populated_authors (_order, _parent_id, id, name) FROM stdin;
\.


--
-- Data for Name: posts_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.posts_rels (id, "order", parent_id, path, posts_id, categories_id, users_id) FROM stdin;
4	1	1	relatedPosts	2	\N	\N
5	2	1	relatedPosts	3	\N	\N
6	1	1	authors	\N	\N	2
7	1	2	relatedPosts	1	\N	\N
8	2	2	relatedPosts	3	\N	\N
9	1	2	authors	\N	\N	2
10	1	3	relatedPosts	1	\N	\N
11	2	3	relatedPosts	2	\N	\N
12	1	3	authors	\N	\N	2
\.


--
-- Data for Name: prayer_requests; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.prayer_requests (id, full_name, contact_info, request, is_confidential, branch_id, status, updated_at, created_at) FROM stdin;
1	Test Visitor	+255700000000	Praying for a blessed launch of Success Chapel website.	t	\N	new	2026-12-13 04:18:46.988+00	2026-12-13 04:18:46.986+00
\.


--
-- Data for Name: radio_settings; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.radio_settings (id, station_name, stream_url, online_radio_box_url, is_live, android_app_url, ios_app_url, updated_at, created_at) FROM stdin;
1	Success Online Radio		https://onlineradiobox.com/tz/success/	t	\N	\N	2026-12-14 06:24:02.789+00	2026-12-13 06:11:52.367+00
\.


--
-- Data for Name: radio_settings_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.radio_settings_locales (tagline, id, _locale, _parent_id) FROM stdin;
24/7 Gospel Radio of Success of Christ Ministries — Streaming Worldwide from Dodoma	3	en	1
\.


--
-- Data for Name: radio_settings_program_schedule; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.radio_settings_program_schedule (_order, _parent_id, id, day, time_range, host) FROM stdin;
1	1	6b1f8b8218a5d20c1a869194	Mon - Fri	06:00 AM - 08:00 AM EAT	Success Chapel Prayer Team
2	1	6b1f8b8218a5d20c1a869195	Mon - Sat	12:00 PM - 02:00 PM EAT	Rev. Dr. Sako Mayrick
3	1	6b1f8b8218a5d20c1a869196	Sunday	08:30 AM - 12:00 PM EAT	Dodoma HQ Sanctuary
\.


--
-- Data for Name: radio_settings_program_schedule_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.radio_settings_program_schedule_locales (program_name, id, _locale, _parent_id) FROM stdin;
Morning Glory & Prayer	7	en	6b1f8b8218a5d20c1a869194
Word of Faith Midday Teaching	8	en	6b1f8b8218a5d20c1a869195
Sunday Live Worship Broadcast	9	en	6b1f8b8218a5d20c1a869196
\.


--
-- Data for Name: redirects; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.redirects (id, "from", to_type, to_url, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: redirects_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.redirects_rels (id, "order", parent_id, path, pages_id, posts_id) FROM stdin;
\.


--
-- Data for Name: search; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.search (id, priority, slug, meta_title, meta_description, meta_image_id, updated_at, created_at) FROM stdin;
1	0	digital-horizons	Digital Horizons: A Glimpse into Tomorrow	Dive into the marvels of modern innovation, where the only constant is change. A journey where pixels and data converge to craft the future.	1	2026-12-13 04:10:06.108+00	2026-12-13 04:10:05.674+00
2	0	global-gaze	Global Gaze: Beyond the Headlines	Explore the untold and overlooked. A magnified view into the corners of the world, where every story deserves its spotlight.	2	2026-12-13 04:10:06.362+00	2026-12-13 04:10:05.789+00
3	0	dollar-and-sense-the-financial-forecast	Dollar and Sense: The Financial Forecast	Money isn't just currency; it's a language. Dive deep into its nuances, where strategy meets intuition in the vast sea of finance.	3	2026-12-13 04:10:06.717+00	2026-12-13 04:10:05.906+00
\.


--
-- Data for Name: search_categories; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.search_categories (_order, _parent_id, id, relation_to, category_i_d, title) FROM stdin;
\.


--
-- Data for Name: search_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.search_locales (title, id, _locale, _parent_id) FROM stdin;
Digital Horizons: A Glimpse into Tomorrow	4	en	1
Global Gaze: Beyond the Headlines	5	en	2
Dollar and Sense: The Financial Forecast	6	en	3
\.


--
-- Data for Name: search_rels; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.search_rels (id, "order", parent_id, path, posts_id) FROM stdin;
4	\N	1	doc	1
5	\N	2	doc	2
6	\N	3	doc	3
\.


--
-- Data for Name: sermons; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.sermons (id, slug, youtube_video_id, speaker, preached_date, scripture_reference, series, language, notes_pdf_id, audio_url, featured, updated_at, created_at, thumbnail_banner_id) FROM stdin;
1	all-things-are-possible-by-faith	dQw4w9WgXcQ	Rev. Dr. Sako Mayrick	2026-12-10 06:11:52.845+00	Luke 9:23 · Mark 9:23	\N	bilingual	\N	\N	t	2026-12-13 06:11:52.884+00	2026-12-13 06:11:52.86+00	\N
2	building-a-godly-family	M7lc1UVf-VE	Rev. Dr. Sako Mayrick	2026-12-03 06:11:52.845+00	Joshua 24:15	\N	bilingual	\N	\N	f	2026-12-13 06:11:52.921+00	2026-12-13 06:11:52.902+00	\N
\.


--
-- Data for Name: sermons_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.sermons_locales (title, summary, id, _locale, _parent_id) FROM stdin;
All Things Are Possible by Faith	A foundational teaching by Rev. Dr. Sako Mayrick on stepping out in bold faith for spiritual, financial, and physical breakthrough.	2	en	1
Yote Yanawezekana kwa Imani	Fundisho la msingi la Rev. Dr. Sako Mayrick kuhusu kutembea katika imani thabiti kwa mafanikio ya kiroho, kifedha na kiafya.	3	sw	1
Building a Christ-Centered Family	Practical biblical principles for strong marriages, parenting, and peace at home.	5	en	2
Kujenga Familia Inayomcha Kristo	Misingi ya Kibiblia kwa ndoa imara, malezi bora na amani nyumbani.	6	sw	2
\.


--
-- Data for Name: sermons_topics; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.sermons_topics ("order", parent_id, value, id) FROM stdin;
1	1	faith	3
2	1	prayer	4
1	2	family	7
2	2	leadership	8
\.


--
-- Data for Name: testimonies; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.testimonies (id, author_name, contact_email, moderation_status, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: testimonies_locales; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.testimonies_locales (title, story, id, _locale, _parent_id) FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (id, name, role, phone, updated_at, created_at, email, reset_password_token, reset_password_expiration, salt, hash, reset_password_requested_at, login_attempts, lock_until) FROM stdin;
2	Demo Author	author	\N	2026-12-13 04:09:59.669+00	2026-12-13 04:09:59.669+00	demo-author@example.com	\N	\N	c8a46db82df1d4215efbfe5306d30c3c09a14a645c21b1ca641e256908ef1179	pbkdf2-sha256-v1:45112982e2825bafc63d836adb31c34915e74ab55c4bfb94ae275536fff3abbe	\N	0	\N
3	Rev. Dr. Sako Mayrick (Admin)	admin	+255 754 000 100	2026-12-13 06:11:48.74+00	2026-12-13 06:11:48.737+00	admin@successchapel.or.tz	\N	\N	64274a00104a35e908156711ca52b48c6e50fbd73046512b9b09f5068c8c17c9	pbkdf2-sha256-v1:7f5366ff47141c1e9c1cd79cb04cb66bfc32ebd4beaa06a16b8a3b9c43842fad	\N	0	\N
1	Renatus Bernardo	admin	0747003357	2026-12-13 04:05:18.58+00	2026-12-13 04:05:18.577+00	info@wolinet.com	\N	\N	b2ee2ad2cea5e510db0fab8da0107b3fcd590e15fdfe87fc47d90b8ec27a5cc3	pbkdf2-sha256-v1:0b1ee82b7922ec438038e9daf3397e4653ece53b5148f9a4e9a4e402f03d7402	\N	0	\N
5	Ministry Content Author	author	+255 754 000 102	2026-12-14 06:24:02.415+00	2026-12-14 06:24:02.413+00	author@successchapel.or.tz	\N	\N	41374ac90c6a2bcded185f3c2870f05454573de7102f079c39d9e09c3eac56b8	pbkdf2-sha256-v1:be9fd6a1dc28f4cfab4bbdd28ca31230c33015913e708268d59011383e0498ed	\N	0	\N
4	Church Media Editor	editor	+255 754 000 101	2026-12-13 06:11:49.221+00	2026-12-13 06:11:49.22+00	media@successchapel.or.tz	\N	\N	583aac670f72462356b4d880f4affd8f38b9d9508d1237505e25ce9c79759356	pbkdf2-sha256-v1:2fbe0b0d241a5251110289e29eafd7e345603b942676b7ebd3a7cd5b34515d0b	\N	0	\N
\.


--
-- Name: _pages_v_blocks_archive_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_blocks_archive_id_seq', 1, true);


--
-- Name: _pages_v_blocks_content_columns_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_blocks_content_columns_id_seq', 6, true);


--
-- Name: _pages_v_blocks_content_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_blocks_content_id_seq', 4, true);


--
-- Name: _pages_v_blocks_cta_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_blocks_cta_id_seq', 1, true);


--
-- Name: _pages_v_blocks_cta_links_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_blocks_cta_links_id_seq', 1, true);


--
-- Name: _pages_v_blocks_form_block_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_blocks_form_block_id_seq', 1, true);


--
-- Name: _pages_v_blocks_media_block_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_blocks_media_block_id_seq', 1, true);


--
-- Name: _pages_v_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_id_seq', 7, true);


--
-- Name: _pages_v_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_locales_id_seq', 41, true);


--
-- Name: _pages_v_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_rels_id_seq', 1, false);


--
-- Name: _pages_v_version_hero_links_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._pages_v_version_hero_links_id_seq', 2, true);


--
-- Name: _posts_v_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._posts_v_id_seq', 6, true);


--
-- Name: _posts_v_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._posts_v_locales_id_seq', 6, true);


--
-- Name: _posts_v_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._posts_v_rels_id_seq', 12, true);


--
-- Name: _posts_v_version_populated_authors_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public._posts_v_version_populated_authors_id_seq', 1, false);


--
-- Name: announcements_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.announcements_id_seq', 1, false);


--
-- Name: announcements_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.announcements_locales_id_seq', 1, false);


--
-- Name: categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.categories_id_seq', 6, true);


--
-- Name: church_branches_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_branches_id_seq', 3, true);


--
-- Name: church_branches_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_branches_locales_id_seq', 17, true);


--
-- Name: church_branches_service_times_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_branches_service_times_locales_id_seq', 18, true);


--
-- Name: church_settings_giving_projects_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_settings_giving_projects_locales_id_seq', 42, true);


--
-- Name: church_settings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_settings_id_seq', 1, true);


--
-- Name: church_settings_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_settings_locales_id_seq', 23, true);


--
-- Name: church_settings_ministry_objectives_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_settings_ministry_objectives_locales_id_seq', 98, true);


--
-- Name: church_settings_pillars_of_faith_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_settings_pillars_of_faith_locales_id_seq', 168, true);


--
-- Name: church_settings_statement_of_faith_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.church_settings_statement_of_faith_locales_id_seq', 56, true);


--
-- Name: events_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.events_id_seq', 7, true);


--
-- Name: events_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.events_locales_id_seq', 21, true);


--
-- Name: footer_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.footer_id_seq', 1, true);


--
-- Name: footer_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.footer_rels_id_seq', 1, false);


--
-- Name: form_submissions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.form_submissions_id_seq', 1, false);


--
-- Name: forms_blocks_checkbox_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_checkbox_locales_id_seq', 1, false);


--
-- Name: forms_blocks_country_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_country_locales_id_seq', 1, false);


--
-- Name: forms_blocks_email_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_email_locales_id_seq', 1, true);


--
-- Name: forms_blocks_message_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_message_locales_id_seq', 1, false);


--
-- Name: forms_blocks_number_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_number_locales_id_seq', 1, true);


--
-- Name: forms_blocks_select_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_select_locales_id_seq', 1, false);


--
-- Name: forms_blocks_select_options_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_select_options_locales_id_seq', 1, false);


--
-- Name: forms_blocks_state_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_state_locales_id_seq', 1, false);


--
-- Name: forms_blocks_text_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_text_locales_id_seq', 1, true);


--
-- Name: forms_blocks_textarea_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_blocks_textarea_locales_id_seq', 1, true);


--
-- Name: forms_emails_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_emails_locales_id_seq', 1, true);


--
-- Name: forms_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_id_seq', 1, true);


--
-- Name: forms_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.forms_locales_id_seq', 1, true);


--
-- Name: giving_records_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.giving_records_id_seq', 1, true);


--
-- Name: header_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.header_id_seq', 1, true);


--
-- Name: header_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.header_rels_id_seq', 1, true);


--
-- Name: media_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.media_id_seq', 12, true);


--
-- Name: ministries_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.ministries_id_seq', 5, true);


--
-- Name: ministries_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.ministries_locales_id_seq', 15, true);


--
-- Name: pages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.pages_id_seq', 5, true);


--
-- Name: pages_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.pages_locales_id_seq', 3, true);


--
-- Name: pages_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.pages_rels_id_seq', 1, false);


--
-- Name: payload_folders_folder_type_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_folders_folder_type_id_seq', 1, false);


--
-- Name: payload_folders_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_folders_id_seq', 1, false);


--
-- Name: payload_jobs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_jobs_id_seq', 1, false);


--
-- Name: payload_kv_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_kv_id_seq', 1, false);


--
-- Name: payload_locked_documents_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_locked_documents_id_seq', 9, true);


--
-- Name: payload_locked_documents_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_locked_documents_rels_id_seq', 18, true);


--
-- Name: payload_migrations_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_migrations_id_seq', 1, true);


--
-- Name: payload_preferences_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_preferences_id_seq', 42, true);


--
-- Name: payload_preferences_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.payload_preferences_rels_id_seq', 151, true);


--
-- Name: posts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.posts_id_seq', 3, true);


--
-- Name: posts_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.posts_locales_id_seq', 6, true);


--
-- Name: posts_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.posts_rels_id_seq', 12, true);


--
-- Name: prayer_requests_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.prayer_requests_id_seq', 1, true);


--
-- Name: radio_settings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.radio_settings_id_seq', 1, true);


--
-- Name: radio_settings_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.radio_settings_locales_id_seq', 3, true);


--
-- Name: radio_settings_program_schedule_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.radio_settings_program_schedule_locales_id_seq', 9, true);


--
-- Name: redirects_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.redirects_id_seq', 1, false);


--
-- Name: redirects_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.redirects_rels_id_seq', 1, false);


--
-- Name: search_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.search_id_seq', 3, true);


--
-- Name: search_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.search_locales_id_seq', 6, true);


--
-- Name: search_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.search_rels_id_seq', 6, true);


--
-- Name: sermons_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.sermons_id_seq', 2, true);


--
-- Name: sermons_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.sermons_locales_id_seq', 6, true);


--
-- Name: sermons_topics_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.sermons_topics_id_seq', 8, true);


--
-- Name: testimonies_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.testimonies_id_seq', 1, false);


--
-- Name: testimonies_locales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.testimonies_locales_id_seq', 1, false);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_id_seq', 5, true);


--
-- Name: _pages_v_blocks_archive _pages_v_blocks_archive_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_archive
    ADD CONSTRAINT _pages_v_blocks_archive_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_content_columns _pages_v_blocks_content_columns_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_content_columns
    ADD CONSTRAINT _pages_v_blocks_content_columns_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_content _pages_v_blocks_content_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_content
    ADD CONSTRAINT _pages_v_blocks_content_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_cta_links _pages_v_blocks_cta_links_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_cta_links
    ADD CONSTRAINT _pages_v_blocks_cta_links_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_cta _pages_v_blocks_cta_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_cta
    ADD CONSTRAINT _pages_v_blocks_cta_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_form_block _pages_v_blocks_form_block_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_form_block
    ADD CONSTRAINT _pages_v_blocks_form_block_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_media_block _pages_v_blocks_media_block_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_media_block
    ADD CONSTRAINT _pages_v_blocks_media_block_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_locales _pages_v_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_locales
    ADD CONSTRAINT _pages_v_locales_pkey PRIMARY KEY (id);


--
-- Name: _pages_v _pages_v_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_rels _pages_v_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_version_hero_links _pages_v_version_hero_links_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_version_hero_links
    ADD CONSTRAINT _pages_v_version_hero_links_pkey PRIMARY KEY (id);


--
-- Name: _posts_v_locales _posts_v_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_locales
    ADD CONSTRAINT _posts_v_locales_pkey PRIMARY KEY (id);


--
-- Name: _posts_v _posts_v_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v
    ADD CONSTRAINT _posts_v_pkey PRIMARY KEY (id);


--
-- Name: _posts_v_rels _posts_v_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_pkey PRIMARY KEY (id);


--
-- Name: _posts_v_version_populated_authors _posts_v_version_populated_authors_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_version_populated_authors
    ADD CONSTRAINT _posts_v_version_populated_authors_pkey PRIMARY KEY (id);


--
-- Name: announcements_locales announcements_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.announcements_locales
    ADD CONSTRAINT announcements_locales_pkey PRIMARY KEY (id);


--
-- Name: announcements announcements_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.announcements
    ADD CONSTRAINT announcements_pkey PRIMARY KEY (id);


--
-- Name: categories_breadcrumbs categories_breadcrumbs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categories_breadcrumbs
    ADD CONSTRAINT categories_breadcrumbs_pkey PRIMARY KEY (id);


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- Name: church_branches_locales church_branches_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches_locales
    ADD CONSTRAINT church_branches_locales_pkey PRIMARY KEY (id);


--
-- Name: church_branches church_branches_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches
    ADD CONSTRAINT church_branches_pkey PRIMARY KEY (id);


--
-- Name: church_branches_service_times_locales church_branches_service_times_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches_service_times_locales
    ADD CONSTRAINT church_branches_service_times_locales_pkey PRIMARY KEY (id);


--
-- Name: church_branches_service_times church_branches_service_times_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches_service_times
    ADD CONSTRAINT church_branches_service_times_pkey PRIMARY KEY (id);


--
-- Name: church_settings_giving_projects_locales church_settings_giving_projects_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_giving_projects_locales
    ADD CONSTRAINT church_settings_giving_projects_locales_pkey PRIMARY KEY (id);


--
-- Name: church_settings_giving_projects church_settings_giving_projects_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_giving_projects
    ADD CONSTRAINT church_settings_giving_projects_pkey PRIMARY KEY (id);


--
-- Name: church_settings_locales church_settings_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_locales
    ADD CONSTRAINT church_settings_locales_pkey PRIMARY KEY (id);


--
-- Name: church_settings_ministry_objectives_locales church_settings_ministry_objectives_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_ministry_objectives_locales
    ADD CONSTRAINT church_settings_ministry_objectives_locales_pkey PRIMARY KEY (id);


--
-- Name: church_settings_ministry_objectives church_settings_ministry_objectives_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_ministry_objectives
    ADD CONSTRAINT church_settings_ministry_objectives_pkey PRIMARY KEY (id);


--
-- Name: church_settings_pillars_of_faith_locales church_settings_pillars_of_faith_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_pillars_of_faith_locales
    ADD CONSTRAINT church_settings_pillars_of_faith_locales_pkey PRIMARY KEY (id);


--
-- Name: church_settings_pillars_of_faith church_settings_pillars_of_faith_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_pillars_of_faith
    ADD CONSTRAINT church_settings_pillars_of_faith_pkey PRIMARY KEY (id);


--
-- Name: church_settings church_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings
    ADD CONSTRAINT church_settings_pkey PRIMARY KEY (id);


--
-- Name: church_settings_statement_of_faith_locales church_settings_statement_of_faith_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_statement_of_faith_locales
    ADD CONSTRAINT church_settings_statement_of_faith_locales_pkey PRIMARY KEY (id);


--
-- Name: church_settings_statement_of_faith church_settings_statement_of_faith_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_statement_of_faith
    ADD CONSTRAINT church_settings_statement_of_faith_pkey PRIMARY KEY (id);


--
-- Name: events_locales events_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events_locales
    ADD CONSTRAINT events_locales_pkey PRIMARY KEY (id);


--
-- Name: events events_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (id);


--
-- Name: footer_nav_items footer_nav_items_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer_nav_items
    ADD CONSTRAINT footer_nav_items_pkey PRIMARY KEY (id);


--
-- Name: footer footer_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer
    ADD CONSTRAINT footer_pkey PRIMARY KEY (id);


--
-- Name: footer_rels footer_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer_rels
    ADD CONSTRAINT footer_rels_pkey PRIMARY KEY (id);


--
-- Name: form_submissions form_submissions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.form_submissions
    ADD CONSTRAINT form_submissions_pkey PRIMARY KEY (id);


--
-- Name: form_submissions_submission_data form_submissions_submission_data_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.form_submissions_submission_data
    ADD CONSTRAINT form_submissions_submission_data_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_checkbox_locales forms_blocks_checkbox_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_checkbox_locales
    ADD CONSTRAINT forms_blocks_checkbox_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_checkbox forms_blocks_checkbox_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_checkbox
    ADD CONSTRAINT forms_blocks_checkbox_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_country_locales forms_blocks_country_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_country_locales
    ADD CONSTRAINT forms_blocks_country_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_country forms_blocks_country_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_country
    ADD CONSTRAINT forms_blocks_country_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_email_locales forms_blocks_email_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_email_locales
    ADD CONSTRAINT forms_blocks_email_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_email forms_blocks_email_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_email
    ADD CONSTRAINT forms_blocks_email_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_message_locales forms_blocks_message_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_message_locales
    ADD CONSTRAINT forms_blocks_message_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_message forms_blocks_message_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_message
    ADD CONSTRAINT forms_blocks_message_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_number_locales forms_blocks_number_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_number_locales
    ADD CONSTRAINT forms_blocks_number_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_number forms_blocks_number_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_number
    ADD CONSTRAINT forms_blocks_number_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_select_locales forms_blocks_select_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select_locales
    ADD CONSTRAINT forms_blocks_select_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_select_options_locales forms_blocks_select_options_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select_options_locales
    ADD CONSTRAINT forms_blocks_select_options_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_select_options forms_blocks_select_options_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select_options
    ADD CONSTRAINT forms_blocks_select_options_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_select forms_blocks_select_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select
    ADD CONSTRAINT forms_blocks_select_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_state_locales forms_blocks_state_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_state_locales
    ADD CONSTRAINT forms_blocks_state_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_state forms_blocks_state_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_state
    ADD CONSTRAINT forms_blocks_state_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_text_locales forms_blocks_text_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_text_locales
    ADD CONSTRAINT forms_blocks_text_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_text forms_blocks_text_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_text
    ADD CONSTRAINT forms_blocks_text_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_textarea_locales forms_blocks_textarea_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_textarea_locales
    ADD CONSTRAINT forms_blocks_textarea_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_textarea forms_blocks_textarea_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_textarea
    ADD CONSTRAINT forms_blocks_textarea_pkey PRIMARY KEY (id);


--
-- Name: forms_emails_locales forms_emails_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_emails_locales
    ADD CONSTRAINT forms_emails_locales_pkey PRIMARY KEY (id);


--
-- Name: forms_emails forms_emails_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_emails
    ADD CONSTRAINT forms_emails_pkey PRIMARY KEY (id);


--
-- Name: forms_locales forms_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_locales
    ADD CONSTRAINT forms_locales_pkey PRIMARY KEY (id);


--
-- Name: forms forms_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms
    ADD CONSTRAINT forms_pkey PRIMARY KEY (id);


--
-- Name: giving_records giving_records_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.giving_records
    ADD CONSTRAINT giving_records_pkey PRIMARY KEY (id);


--
-- Name: header_nav_items header_nav_items_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header_nav_items
    ADD CONSTRAINT header_nav_items_pkey PRIMARY KEY (id);


--
-- Name: header header_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header
    ADD CONSTRAINT header_pkey PRIMARY KEY (id);


--
-- Name: header_rels header_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header_rels
    ADD CONSTRAINT header_rels_pkey PRIMARY KEY (id);


--
-- Name: media media_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.media
    ADD CONSTRAINT media_pkey PRIMARY KEY (id);


--
-- Name: ministries_locales ministries_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ministries_locales
    ADD CONSTRAINT ministries_locales_pkey PRIMARY KEY (id);


--
-- Name: ministries ministries_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ministries
    ADD CONSTRAINT ministries_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_archive pages_blocks_archive_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_archive
    ADD CONSTRAINT pages_blocks_archive_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_content_columns pages_blocks_content_columns_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_content_columns
    ADD CONSTRAINT pages_blocks_content_columns_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_content pages_blocks_content_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_content
    ADD CONSTRAINT pages_blocks_content_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_cta_links pages_blocks_cta_links_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_cta_links
    ADD CONSTRAINT pages_blocks_cta_links_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_cta pages_blocks_cta_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_cta
    ADD CONSTRAINT pages_blocks_cta_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_form_block pages_blocks_form_block_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_form_block
    ADD CONSTRAINT pages_blocks_form_block_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_media_block pages_blocks_media_block_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_media_block
    ADD CONSTRAINT pages_blocks_media_block_pkey PRIMARY KEY (id);


--
-- Name: pages_hero_links pages_hero_links_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_hero_links
    ADD CONSTRAINT pages_hero_links_pkey PRIMARY KEY (id);


--
-- Name: pages_locales pages_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_locales
    ADD CONSTRAINT pages_locales_pkey PRIMARY KEY (id);


--
-- Name: pages pages_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_pkey PRIMARY KEY (id);


--
-- Name: pages_rels pages_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_pkey PRIMARY KEY (id);


--
-- Name: payload_folders_folder_type payload_folders_folder_type_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_folders_folder_type
    ADD CONSTRAINT payload_folders_folder_type_pkey PRIMARY KEY (id);


--
-- Name: payload_folders payload_folders_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_folders
    ADD CONSTRAINT payload_folders_pkey PRIMARY KEY (id);


--
-- Name: payload_jobs_log payload_jobs_log_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_jobs_log
    ADD CONSTRAINT payload_jobs_log_pkey PRIMARY KEY (id);


--
-- Name: payload_jobs payload_jobs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_jobs
    ADD CONSTRAINT payload_jobs_pkey PRIMARY KEY (id);


--
-- Name: payload_kv payload_kv_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_kv
    ADD CONSTRAINT payload_kv_pkey PRIMARY KEY (id);


--
-- Name: payload_locked_documents payload_locked_documents_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents
    ADD CONSTRAINT payload_locked_documents_pkey PRIMARY KEY (id);


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_pkey PRIMARY KEY (id);


--
-- Name: payload_migrations payload_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_migrations
    ADD CONSTRAINT payload_migrations_pkey PRIMARY KEY (id);


--
-- Name: payload_preferences payload_preferences_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_preferences
    ADD CONSTRAINT payload_preferences_pkey PRIMARY KEY (id);


--
-- Name: payload_preferences_rels payload_preferences_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_pkey PRIMARY KEY (id);


--
-- Name: posts_locales posts_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_locales
    ADD CONSTRAINT posts_locales_pkey PRIMARY KEY (id);


--
-- Name: posts posts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_pkey PRIMARY KEY (id);


--
-- Name: posts_populated_authors posts_populated_authors_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_populated_authors
    ADD CONSTRAINT posts_populated_authors_pkey PRIMARY KEY (id);


--
-- Name: posts_rels posts_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_pkey PRIMARY KEY (id);


--
-- Name: prayer_requests prayer_requests_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prayer_requests
    ADD CONSTRAINT prayer_requests_pkey PRIMARY KEY (id);


--
-- Name: radio_settings_locales radio_settings_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings_locales
    ADD CONSTRAINT radio_settings_locales_pkey PRIMARY KEY (id);


--
-- Name: radio_settings radio_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings
    ADD CONSTRAINT radio_settings_pkey PRIMARY KEY (id);


--
-- Name: radio_settings_program_schedule_locales radio_settings_program_schedule_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings_program_schedule_locales
    ADD CONSTRAINT radio_settings_program_schedule_locales_pkey PRIMARY KEY (id);


--
-- Name: radio_settings_program_schedule radio_settings_program_schedule_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings_program_schedule
    ADD CONSTRAINT radio_settings_program_schedule_pkey PRIMARY KEY (id);


--
-- Name: redirects redirects_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.redirects
    ADD CONSTRAINT redirects_pkey PRIMARY KEY (id);


--
-- Name: redirects_rels redirects_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.redirects_rels
    ADD CONSTRAINT redirects_rels_pkey PRIMARY KEY (id);


--
-- Name: search_categories search_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_categories
    ADD CONSTRAINT search_categories_pkey PRIMARY KEY (id);


--
-- Name: search_locales search_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_locales
    ADD CONSTRAINT search_locales_pkey PRIMARY KEY (id);


--
-- Name: search search_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search
    ADD CONSTRAINT search_pkey PRIMARY KEY (id);


--
-- Name: search_rels search_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_rels
    ADD CONSTRAINT search_rels_pkey PRIMARY KEY (id);


--
-- Name: sermons_locales sermons_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons_locales
    ADD CONSTRAINT sermons_locales_pkey PRIMARY KEY (id);


--
-- Name: sermons sermons_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons
    ADD CONSTRAINT sermons_pkey PRIMARY KEY (id);


--
-- Name: sermons_topics sermons_topics_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons_topics
    ADD CONSTRAINT sermons_topics_pkey PRIMARY KEY (id);


--
-- Name: testimonies_locales testimonies_locales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.testimonies_locales
    ADD CONSTRAINT testimonies_locales_pkey PRIMARY KEY (id);


--
-- Name: testimonies testimonies_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.testimonies
    ADD CONSTRAINT testimonies_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users_sessions users_sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users_sessions
    ADD CONSTRAINT users_sessions_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_autosave_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_autosave_idx ON public._pages_v USING btree (autosave);


--
-- Name: _pages_v_blocks_archive_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_archive_order_idx ON public._pages_v_blocks_archive USING btree (_order);


--
-- Name: _pages_v_blocks_archive_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_archive_parent_id_idx ON public._pages_v_blocks_archive USING btree (_parent_id);


--
-- Name: _pages_v_blocks_archive_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_archive_path_idx ON public._pages_v_blocks_archive USING btree (_path);


--
-- Name: _pages_v_blocks_content_columns_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_content_columns_order_idx ON public._pages_v_blocks_content_columns USING btree (_order);


--
-- Name: _pages_v_blocks_content_columns_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_content_columns_parent_id_idx ON public._pages_v_blocks_content_columns USING btree (_parent_id);


--
-- Name: _pages_v_blocks_content_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_content_order_idx ON public._pages_v_blocks_content USING btree (_order);


--
-- Name: _pages_v_blocks_content_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_content_parent_id_idx ON public._pages_v_blocks_content USING btree (_parent_id);


--
-- Name: _pages_v_blocks_content_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_content_path_idx ON public._pages_v_blocks_content USING btree (_path);


--
-- Name: _pages_v_blocks_cta_links_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_cta_links_order_idx ON public._pages_v_blocks_cta_links USING btree (_order);


--
-- Name: _pages_v_blocks_cta_links_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_cta_links_parent_id_idx ON public._pages_v_blocks_cta_links USING btree (_parent_id);


--
-- Name: _pages_v_blocks_cta_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_cta_order_idx ON public._pages_v_blocks_cta USING btree (_order);


--
-- Name: _pages_v_blocks_cta_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_cta_parent_id_idx ON public._pages_v_blocks_cta USING btree (_parent_id);


--
-- Name: _pages_v_blocks_cta_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_cta_path_idx ON public._pages_v_blocks_cta USING btree (_path);


--
-- Name: _pages_v_blocks_form_block_form_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_form_block_form_idx ON public._pages_v_blocks_form_block USING btree (form_id);


--
-- Name: _pages_v_blocks_form_block_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_form_block_order_idx ON public._pages_v_blocks_form_block USING btree (_order);


--
-- Name: _pages_v_blocks_form_block_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_form_block_parent_id_idx ON public._pages_v_blocks_form_block USING btree (_parent_id);


--
-- Name: _pages_v_blocks_form_block_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_form_block_path_idx ON public._pages_v_blocks_form_block USING btree (_path);


--
-- Name: _pages_v_blocks_media_block_media_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_media_block_media_idx ON public._pages_v_blocks_media_block USING btree (media_id);


--
-- Name: _pages_v_blocks_media_block_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_media_block_order_idx ON public._pages_v_blocks_media_block USING btree (_order);


--
-- Name: _pages_v_blocks_media_block_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_media_block_parent_id_idx ON public._pages_v_blocks_media_block USING btree (_parent_id);


--
-- Name: _pages_v_blocks_media_block_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_blocks_media_block_path_idx ON public._pages_v_blocks_media_block USING btree (_path);


--
-- Name: _pages_v_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_created_at_idx ON public._pages_v USING btree (created_at);


--
-- Name: _pages_v_latest_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_latest_idx ON public._pages_v USING btree (latest);


--
-- Name: _pages_v_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX _pages_v_locales_locale_parent_id_unique ON public._pages_v_locales USING btree (_locale, _parent_id);


--
-- Name: _pages_v_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_locales_parent_id_idx ON public._pages_v_locales USING btree (_parent_id);


--
-- Name: _pages_v_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_parent_idx ON public._pages_v USING btree (parent_id);


--
-- Name: _pages_v_published_locale_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_published_locale_idx ON public._pages_v USING btree (published_locale);


--
-- Name: _pages_v_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_rels_categories_id_idx ON public._pages_v_rels USING btree (categories_id);


--
-- Name: _pages_v_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_rels_order_idx ON public._pages_v_rels USING btree ("order");


--
-- Name: _pages_v_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_rels_pages_id_idx ON public._pages_v_rels USING btree (pages_id);


--
-- Name: _pages_v_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_rels_parent_idx ON public._pages_v_rels USING btree (parent_id);


--
-- Name: _pages_v_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_rels_path_idx ON public._pages_v_rels USING btree (path);


--
-- Name: _pages_v_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_rels_posts_id_idx ON public._pages_v_rels USING btree (posts_id);


--
-- Name: _pages_v_snapshot_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_snapshot_idx ON public._pages_v USING btree (snapshot);


--
-- Name: _pages_v_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_updated_at_idx ON public._pages_v USING btree (updated_at);


--
-- Name: _pages_v_version_hero_links_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_version_hero_links_order_idx ON public._pages_v_version_hero_links USING btree (_order);


--
-- Name: _pages_v_version_hero_links_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_version_hero_links_parent_id_idx ON public._pages_v_version_hero_links USING btree (_parent_id);


--
-- Name: _pages_v_version_hero_version_hero_media_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_version_hero_version_hero_media_idx ON public._pages_v USING btree (version_hero_media_id);


--
-- Name: _pages_v_version_meta_version_meta_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_version_meta_version_meta_image_idx ON public._pages_v_locales USING btree (version_meta_image_id, _locale);


--
-- Name: _pages_v_version_version__status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_version_version__status_idx ON public._pages_v USING btree (version__status);


--
-- Name: _pages_v_version_version_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_version_version_created_at_idx ON public._pages_v USING btree (version_created_at);


--
-- Name: _pages_v_version_version_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_version_version_slug_idx ON public._pages_v USING btree (version_slug);


--
-- Name: _pages_v_version_version_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _pages_v_version_version_updated_at_idx ON public._pages_v USING btree (version_updated_at);


--
-- Name: _posts_v_autosave_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_autosave_idx ON public._posts_v USING btree (autosave);


--
-- Name: _posts_v_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_created_at_idx ON public._posts_v USING btree (created_at);


--
-- Name: _posts_v_latest_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_latest_idx ON public._posts_v USING btree (latest);


--
-- Name: _posts_v_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX _posts_v_locales_locale_parent_id_unique ON public._posts_v_locales USING btree (_locale, _parent_id);


--
-- Name: _posts_v_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_locales_parent_id_idx ON public._posts_v_locales USING btree (_parent_id);


--
-- Name: _posts_v_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_parent_idx ON public._posts_v USING btree (parent_id);


--
-- Name: _posts_v_published_locale_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_published_locale_idx ON public._posts_v USING btree (published_locale);


--
-- Name: _posts_v_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_rels_categories_id_idx ON public._posts_v_rels USING btree (categories_id);


--
-- Name: _posts_v_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_rels_order_idx ON public._posts_v_rels USING btree ("order");


--
-- Name: _posts_v_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_rels_parent_idx ON public._posts_v_rels USING btree (parent_id);


--
-- Name: _posts_v_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_rels_path_idx ON public._posts_v_rels USING btree (path);


--
-- Name: _posts_v_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_rels_posts_id_idx ON public._posts_v_rels USING btree (posts_id);


--
-- Name: _posts_v_rels_users_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_rels_users_id_idx ON public._posts_v_rels USING btree (users_id);


--
-- Name: _posts_v_snapshot_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_snapshot_idx ON public._posts_v USING btree (snapshot);


--
-- Name: _posts_v_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_updated_at_idx ON public._posts_v USING btree (updated_at);


--
-- Name: _posts_v_version_meta_version_meta_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_version_meta_version_meta_image_idx ON public._posts_v_locales USING btree (version_meta_image_id, _locale);


--
-- Name: _posts_v_version_populated_authors_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_version_populated_authors_order_idx ON public._posts_v_version_populated_authors USING btree (_order);


--
-- Name: _posts_v_version_populated_authors_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_version_populated_authors_parent_id_idx ON public._posts_v_version_populated_authors USING btree (_parent_id);


--
-- Name: _posts_v_version_version__status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_version_version__status_idx ON public._posts_v USING btree (version__status);


--
-- Name: _posts_v_version_version_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_version_version_created_at_idx ON public._posts_v USING btree (version_created_at);


--
-- Name: _posts_v_version_version_hero_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_version_version_hero_image_idx ON public._posts_v USING btree (version_hero_image_id);


--
-- Name: _posts_v_version_version_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_version_version_slug_idx ON public._posts_v USING btree (version_slug);


--
-- Name: _posts_v_version_version_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX _posts_v_version_version_updated_at_idx ON public._posts_v USING btree (version_updated_at);


--
-- Name: announcements_branch_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX announcements_branch_idx ON public.announcements USING btree (branch_id);


--
-- Name: announcements_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX announcements_created_at_idx ON public.announcements USING btree (created_at);


--
-- Name: announcements_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX announcements_locales_locale_parent_id_unique ON public.announcements_locales USING btree (_locale, _parent_id);


--
-- Name: announcements_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX announcements_locales_parent_id_idx ON public.announcements_locales USING btree (_parent_id);


--
-- Name: announcements_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX announcements_updated_at_idx ON public.announcements USING btree (updated_at);


--
-- Name: categories_breadcrumbs_doc_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX categories_breadcrumbs_doc_idx ON public.categories_breadcrumbs USING btree (doc_id);


--
-- Name: categories_breadcrumbs_locale_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX categories_breadcrumbs_locale_idx ON public.categories_breadcrumbs USING btree (_locale);


--
-- Name: categories_breadcrumbs_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX categories_breadcrumbs_order_idx ON public.categories_breadcrumbs USING btree (_order);


--
-- Name: categories_breadcrumbs_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX categories_breadcrumbs_parent_id_idx ON public.categories_breadcrumbs USING btree (_parent_id);


--
-- Name: categories_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX categories_created_at_idx ON public.categories USING btree (created_at);


--
-- Name: categories_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX categories_parent_idx ON public.categories USING btree (parent_id);


--
-- Name: categories_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX categories_slug_idx ON public.categories USING btree (slug);


--
-- Name: categories_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX categories_updated_at_idx ON public.categories USING btree (updated_at);


--
-- Name: church_branches_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_branches_created_at_idx ON public.church_branches USING btree (created_at);


--
-- Name: church_branches_hero_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_branches_hero_image_idx ON public.church_branches USING btree (hero_image_id);


--
-- Name: church_branches_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX church_branches_locales_locale_parent_id_unique ON public.church_branches_locales USING btree (_locale, _parent_id);


--
-- Name: church_branches_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_branches_locales_parent_id_idx ON public.church_branches_locales USING btree (_parent_id);


--
-- Name: church_branches_service_times_locales_locale_parent_id_uniqu; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX church_branches_service_times_locales_locale_parent_id_uniqu ON public.church_branches_service_times_locales USING btree (_locale, _parent_id);


--
-- Name: church_branches_service_times_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_branches_service_times_locales_parent_id_idx ON public.church_branches_service_times_locales USING btree (_parent_id);


--
-- Name: church_branches_service_times_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_branches_service_times_order_idx ON public.church_branches_service_times USING btree (_order);


--
-- Name: church_branches_service_times_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_branches_service_times_parent_id_idx ON public.church_branches_service_times USING btree (_parent_id);


--
-- Name: church_branches_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX church_branches_slug_idx ON public.church_branches USING btree (slug);


--
-- Name: church_branches_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_branches_updated_at_idx ON public.church_branches USING btree (updated_at);


--
-- Name: church_settings_giving_projects_locales_locale_parent_id_uni; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX church_settings_giving_projects_locales_locale_parent_id_uni ON public.church_settings_giving_projects_locales USING btree (_locale, _parent_id);


--
-- Name: church_settings_giving_projects_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_giving_projects_locales_parent_id_idx ON public.church_settings_giving_projects_locales USING btree (_parent_id);


--
-- Name: church_settings_giving_projects_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_giving_projects_order_idx ON public.church_settings_giving_projects USING btree (_order);


--
-- Name: church_settings_giving_projects_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_giving_projects_parent_id_idx ON public.church_settings_giving_projects USING btree (_parent_id);


--
-- Name: church_settings_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX church_settings_locales_locale_parent_id_unique ON public.church_settings_locales USING btree (_locale, _parent_id);


--
-- Name: church_settings_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_locales_parent_id_idx ON public.church_settings_locales USING btree (_parent_id);


--
-- Name: church_settings_ministry_objectives_locales_locale_parent_id; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX church_settings_ministry_objectives_locales_locale_parent_id ON public.church_settings_ministry_objectives_locales USING btree (_locale, _parent_id);


--
-- Name: church_settings_ministry_objectives_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_ministry_objectives_locales_parent_id_idx ON public.church_settings_ministry_objectives_locales USING btree (_parent_id);


--
-- Name: church_settings_ministry_objectives_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_ministry_objectives_order_idx ON public.church_settings_ministry_objectives USING btree (_order);


--
-- Name: church_settings_ministry_objectives_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_ministry_objectives_parent_id_idx ON public.church_settings_ministry_objectives USING btree (_parent_id);


--
-- Name: church_settings_pastor_welcome_pastor_welcome_pastor_pho_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_pastor_welcome_pastor_welcome_pastor_pho_idx ON public.church_settings USING btree (pastor_welcome_pastor_photo_id);


--
-- Name: church_settings_pillars_of_faith_locales_locale_parent_id_un; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX church_settings_pillars_of_faith_locales_locale_parent_id_un ON public.church_settings_pillars_of_faith_locales USING btree (_locale, _parent_id);


--
-- Name: church_settings_pillars_of_faith_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_pillars_of_faith_locales_parent_id_idx ON public.church_settings_pillars_of_faith_locales USING btree (_parent_id);


--
-- Name: church_settings_pillars_of_faith_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_pillars_of_faith_order_idx ON public.church_settings_pillars_of_faith USING btree (_order);


--
-- Name: church_settings_pillars_of_faith_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_pillars_of_faith_parent_id_idx ON public.church_settings_pillars_of_faith USING btree (_parent_id);


--
-- Name: church_settings_statement_of_faith_locales_locale_parent_id_; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX church_settings_statement_of_faith_locales_locale_parent_id_ ON public.church_settings_statement_of_faith_locales USING btree (_locale, _parent_id);


--
-- Name: church_settings_statement_of_faith_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_statement_of_faith_locales_parent_id_idx ON public.church_settings_statement_of_faith_locales USING btree (_parent_id);


--
-- Name: church_settings_statement_of_faith_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_statement_of_faith_order_idx ON public.church_settings_statement_of_faith USING btree (_order);


--
-- Name: church_settings_statement_of_faith_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX church_settings_statement_of_faith_parent_id_idx ON public.church_settings_statement_of_faith USING btree (_parent_id);


--
-- Name: events_branch_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX events_branch_idx ON public.events USING btree (branch_id);


--
-- Name: events_cover_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX events_cover_image_idx ON public.events USING btree (cover_image_id);


--
-- Name: events_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX events_created_at_idx ON public.events USING btree (created_at);


--
-- Name: events_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX events_locales_locale_parent_id_unique ON public.events_locales USING btree (_locale, _parent_id);


--
-- Name: events_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX events_locales_parent_id_idx ON public.events_locales USING btree (_parent_id);


--
-- Name: events_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX events_slug_idx ON public.events USING btree (slug);


--
-- Name: events_start_date_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX events_start_date_idx ON public.events USING btree (start_date);


--
-- Name: events_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX events_updated_at_idx ON public.events USING btree (updated_at);


--
-- Name: footer_nav_items_locale_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_nav_items_locale_idx ON public.footer_nav_items USING btree (_locale);


--
-- Name: footer_nav_items_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_nav_items_order_idx ON public.footer_nav_items USING btree (_order);


--
-- Name: footer_nav_items_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_nav_items_parent_id_idx ON public.footer_nav_items USING btree (_parent_id);


--
-- Name: footer_rels_locale_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_rels_locale_idx ON public.footer_rels USING btree (locale);


--
-- Name: footer_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_rels_order_idx ON public.footer_rels USING btree ("order");


--
-- Name: footer_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_rels_pages_id_idx ON public.footer_rels USING btree (pages_id, locale);


--
-- Name: footer_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_rels_parent_idx ON public.footer_rels USING btree (parent_id);


--
-- Name: footer_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_rels_path_idx ON public.footer_rels USING btree (path);


--
-- Name: footer_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX footer_rels_posts_id_idx ON public.footer_rels USING btree (posts_id, locale);


--
-- Name: form_submissions_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX form_submissions_created_at_idx ON public.form_submissions USING btree (created_at);


--
-- Name: form_submissions_form_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX form_submissions_form_idx ON public.form_submissions USING btree (form_id);


--
-- Name: form_submissions_submission_data_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX form_submissions_submission_data_order_idx ON public.form_submissions_submission_data USING btree (_order);


--
-- Name: form_submissions_submission_data_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX form_submissions_submission_data_parent_id_idx ON public.form_submissions_submission_data USING btree (_parent_id);


--
-- Name: form_submissions_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX form_submissions_updated_at_idx ON public.form_submissions USING btree (updated_at);


--
-- Name: forms_blocks_checkbox_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_checkbox_locales_locale_parent_id_unique ON public.forms_blocks_checkbox_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_checkbox_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_checkbox_locales_parent_id_idx ON public.forms_blocks_checkbox_locales USING btree (_parent_id);


--
-- Name: forms_blocks_checkbox_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_checkbox_order_idx ON public.forms_blocks_checkbox USING btree (_order);


--
-- Name: forms_blocks_checkbox_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_checkbox_parent_id_idx ON public.forms_blocks_checkbox USING btree (_parent_id);


--
-- Name: forms_blocks_checkbox_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_checkbox_path_idx ON public.forms_blocks_checkbox USING btree (_path);


--
-- Name: forms_blocks_country_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_country_locales_locale_parent_id_unique ON public.forms_blocks_country_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_country_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_country_locales_parent_id_idx ON public.forms_blocks_country_locales USING btree (_parent_id);


--
-- Name: forms_blocks_country_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_country_order_idx ON public.forms_blocks_country USING btree (_order);


--
-- Name: forms_blocks_country_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_country_parent_id_idx ON public.forms_blocks_country USING btree (_parent_id);


--
-- Name: forms_blocks_country_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_country_path_idx ON public.forms_blocks_country USING btree (_path);


--
-- Name: forms_blocks_email_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_email_locales_locale_parent_id_unique ON public.forms_blocks_email_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_email_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_email_locales_parent_id_idx ON public.forms_blocks_email_locales USING btree (_parent_id);


--
-- Name: forms_blocks_email_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_email_order_idx ON public.forms_blocks_email USING btree (_order);


--
-- Name: forms_blocks_email_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_email_parent_id_idx ON public.forms_blocks_email USING btree (_parent_id);


--
-- Name: forms_blocks_email_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_email_path_idx ON public.forms_blocks_email USING btree (_path);


--
-- Name: forms_blocks_message_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_message_locales_locale_parent_id_unique ON public.forms_blocks_message_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_message_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_message_locales_parent_id_idx ON public.forms_blocks_message_locales USING btree (_parent_id);


--
-- Name: forms_blocks_message_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_message_order_idx ON public.forms_blocks_message USING btree (_order);


--
-- Name: forms_blocks_message_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_message_parent_id_idx ON public.forms_blocks_message USING btree (_parent_id);


--
-- Name: forms_blocks_message_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_message_path_idx ON public.forms_blocks_message USING btree (_path);


--
-- Name: forms_blocks_number_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_number_locales_locale_parent_id_unique ON public.forms_blocks_number_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_number_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_number_locales_parent_id_idx ON public.forms_blocks_number_locales USING btree (_parent_id);


--
-- Name: forms_blocks_number_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_number_order_idx ON public.forms_blocks_number USING btree (_order);


--
-- Name: forms_blocks_number_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_number_parent_id_idx ON public.forms_blocks_number USING btree (_parent_id);


--
-- Name: forms_blocks_number_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_number_path_idx ON public.forms_blocks_number USING btree (_path);


--
-- Name: forms_blocks_select_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_select_locales_locale_parent_id_unique ON public.forms_blocks_select_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_select_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_select_locales_parent_id_idx ON public.forms_blocks_select_locales USING btree (_parent_id);


--
-- Name: forms_blocks_select_options_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_select_options_locales_locale_parent_id_unique ON public.forms_blocks_select_options_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_select_options_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_select_options_locales_parent_id_idx ON public.forms_blocks_select_options_locales USING btree (_parent_id);


--
-- Name: forms_blocks_select_options_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_select_options_order_idx ON public.forms_blocks_select_options USING btree (_order);


--
-- Name: forms_blocks_select_options_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_select_options_parent_id_idx ON public.forms_blocks_select_options USING btree (_parent_id);


--
-- Name: forms_blocks_select_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_select_order_idx ON public.forms_blocks_select USING btree (_order);


--
-- Name: forms_blocks_select_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_select_parent_id_idx ON public.forms_blocks_select USING btree (_parent_id);


--
-- Name: forms_blocks_select_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_select_path_idx ON public.forms_blocks_select USING btree (_path);


--
-- Name: forms_blocks_state_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_state_locales_locale_parent_id_unique ON public.forms_blocks_state_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_state_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_state_locales_parent_id_idx ON public.forms_blocks_state_locales USING btree (_parent_id);


--
-- Name: forms_blocks_state_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_state_order_idx ON public.forms_blocks_state USING btree (_order);


--
-- Name: forms_blocks_state_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_state_parent_id_idx ON public.forms_blocks_state USING btree (_parent_id);


--
-- Name: forms_blocks_state_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_state_path_idx ON public.forms_blocks_state USING btree (_path);


--
-- Name: forms_blocks_text_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_text_locales_locale_parent_id_unique ON public.forms_blocks_text_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_text_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_text_locales_parent_id_idx ON public.forms_blocks_text_locales USING btree (_parent_id);


--
-- Name: forms_blocks_text_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_text_order_idx ON public.forms_blocks_text USING btree (_order);


--
-- Name: forms_blocks_text_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_text_parent_id_idx ON public.forms_blocks_text USING btree (_parent_id);


--
-- Name: forms_blocks_text_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_text_path_idx ON public.forms_blocks_text USING btree (_path);


--
-- Name: forms_blocks_textarea_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_blocks_textarea_locales_locale_parent_id_unique ON public.forms_blocks_textarea_locales USING btree (_locale, _parent_id);


--
-- Name: forms_blocks_textarea_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_textarea_locales_parent_id_idx ON public.forms_blocks_textarea_locales USING btree (_parent_id);


--
-- Name: forms_blocks_textarea_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_textarea_order_idx ON public.forms_blocks_textarea USING btree (_order);


--
-- Name: forms_blocks_textarea_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_textarea_parent_id_idx ON public.forms_blocks_textarea USING btree (_parent_id);


--
-- Name: forms_blocks_textarea_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_blocks_textarea_path_idx ON public.forms_blocks_textarea USING btree (_path);


--
-- Name: forms_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_created_at_idx ON public.forms USING btree (created_at);


--
-- Name: forms_emails_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_emails_locales_locale_parent_id_unique ON public.forms_emails_locales USING btree (_locale, _parent_id);


--
-- Name: forms_emails_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_emails_locales_parent_id_idx ON public.forms_emails_locales USING btree (_parent_id);


--
-- Name: forms_emails_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_emails_order_idx ON public.forms_emails USING btree (_order);


--
-- Name: forms_emails_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_emails_parent_id_idx ON public.forms_emails USING btree (_parent_id);


--
-- Name: forms_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX forms_locales_locale_parent_id_unique ON public.forms_locales USING btree (_locale, _parent_id);


--
-- Name: forms_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_locales_parent_id_idx ON public.forms_locales USING btree (_parent_id);


--
-- Name: forms_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX forms_updated_at_idx ON public.forms USING btree (updated_at);


--
-- Name: giving_records_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX giving_records_created_at_idx ON public.giving_records USING btree (created_at);


--
-- Name: giving_records_reference_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX giving_records_reference_idx ON public.giving_records USING btree (reference);


--
-- Name: giving_records_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX giving_records_updated_at_idx ON public.giving_records USING btree (updated_at);


--
-- Name: header_nav_items_locale_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_nav_items_locale_idx ON public.header_nav_items USING btree (_locale);


--
-- Name: header_nav_items_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_nav_items_order_idx ON public.header_nav_items USING btree (_order);


--
-- Name: header_nav_items_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_nav_items_parent_id_idx ON public.header_nav_items USING btree (_parent_id);


--
-- Name: header_rels_locale_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_rels_locale_idx ON public.header_rels USING btree (locale);


--
-- Name: header_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_rels_order_idx ON public.header_rels USING btree ("order");


--
-- Name: header_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_rels_pages_id_idx ON public.header_rels USING btree (pages_id, locale);


--
-- Name: header_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_rels_parent_idx ON public.header_rels USING btree (parent_id);


--
-- Name: header_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_rels_path_idx ON public.header_rels USING btree (path);


--
-- Name: header_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX header_rels_posts_id_idx ON public.header_rels USING btree (posts_id, locale);


--
-- Name: media_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_created_at_idx ON public.media USING btree (created_at);


--
-- Name: media_filename_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX media_filename_idx ON public.media USING btree (filename);


--
-- Name: media_folder_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_folder_idx ON public.media USING btree (folder_id);


--
-- Name: media_sizes_large_sizes_large_filename_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_sizes_large_sizes_large_filename_idx ON public.media USING btree (sizes_large_filename);


--
-- Name: media_sizes_medium_sizes_medium_filename_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_sizes_medium_sizes_medium_filename_idx ON public.media USING btree (sizes_medium_filename);


--
-- Name: media_sizes_og_sizes_og_filename_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_sizes_og_sizes_og_filename_idx ON public.media USING btree (sizes_og_filename);


--
-- Name: media_sizes_small_sizes_small_filename_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_sizes_small_sizes_small_filename_idx ON public.media USING btree (sizes_small_filename);


--
-- Name: media_sizes_square_sizes_square_filename_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_sizes_square_sizes_square_filename_idx ON public.media USING btree (sizes_square_filename);


--
-- Name: media_sizes_thumbnail_sizes_thumbnail_filename_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_sizes_thumbnail_sizes_thumbnail_filename_idx ON public.media USING btree (sizes_thumbnail_filename);


--
-- Name: media_sizes_xlarge_sizes_xlarge_filename_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_sizes_xlarge_sizes_xlarge_filename_idx ON public.media USING btree (sizes_xlarge_filename);


--
-- Name: media_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX media_updated_at_idx ON public.media USING btree (updated_at);


--
-- Name: ministries_cover_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ministries_cover_image_idx ON public.ministries USING btree (cover_image_id);


--
-- Name: ministries_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ministries_created_at_idx ON public.ministries USING btree (created_at);


--
-- Name: ministries_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX ministries_locales_locale_parent_id_unique ON public.ministries_locales USING btree (_locale, _parent_id);


--
-- Name: ministries_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ministries_locales_parent_id_idx ON public.ministries_locales USING btree (_parent_id);


--
-- Name: ministries_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX ministries_slug_idx ON public.ministries USING btree (slug);


--
-- Name: ministries_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ministries_updated_at_idx ON public.ministries USING btree (updated_at);


--
-- Name: pages__status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages__status_idx ON public.pages USING btree (_status);


--
-- Name: pages_blocks_archive_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_archive_order_idx ON public.pages_blocks_archive USING btree (_order);


--
-- Name: pages_blocks_archive_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_archive_parent_id_idx ON public.pages_blocks_archive USING btree (_parent_id);


--
-- Name: pages_blocks_archive_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_archive_path_idx ON public.pages_blocks_archive USING btree (_path);


--
-- Name: pages_blocks_content_columns_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_content_columns_order_idx ON public.pages_blocks_content_columns USING btree (_order);


--
-- Name: pages_blocks_content_columns_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_content_columns_parent_id_idx ON public.pages_blocks_content_columns USING btree (_parent_id);


--
-- Name: pages_blocks_content_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_content_order_idx ON public.pages_blocks_content USING btree (_order);


--
-- Name: pages_blocks_content_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_content_parent_id_idx ON public.pages_blocks_content USING btree (_parent_id);


--
-- Name: pages_blocks_content_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_content_path_idx ON public.pages_blocks_content USING btree (_path);


--
-- Name: pages_blocks_cta_links_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_cta_links_order_idx ON public.pages_blocks_cta_links USING btree (_order);


--
-- Name: pages_blocks_cta_links_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_cta_links_parent_id_idx ON public.pages_blocks_cta_links USING btree (_parent_id);


--
-- Name: pages_blocks_cta_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_cta_order_idx ON public.pages_blocks_cta USING btree (_order);


--
-- Name: pages_blocks_cta_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_cta_parent_id_idx ON public.pages_blocks_cta USING btree (_parent_id);


--
-- Name: pages_blocks_cta_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_cta_path_idx ON public.pages_blocks_cta USING btree (_path);


--
-- Name: pages_blocks_form_block_form_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_form_block_form_idx ON public.pages_blocks_form_block USING btree (form_id);


--
-- Name: pages_blocks_form_block_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_form_block_order_idx ON public.pages_blocks_form_block USING btree (_order);


--
-- Name: pages_blocks_form_block_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_form_block_parent_id_idx ON public.pages_blocks_form_block USING btree (_parent_id);


--
-- Name: pages_blocks_form_block_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_form_block_path_idx ON public.pages_blocks_form_block USING btree (_path);


--
-- Name: pages_blocks_media_block_media_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_media_block_media_idx ON public.pages_blocks_media_block USING btree (media_id);


--
-- Name: pages_blocks_media_block_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_media_block_order_idx ON public.pages_blocks_media_block USING btree (_order);


--
-- Name: pages_blocks_media_block_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_media_block_parent_id_idx ON public.pages_blocks_media_block USING btree (_parent_id);


--
-- Name: pages_blocks_media_block_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_blocks_media_block_path_idx ON public.pages_blocks_media_block USING btree (_path);


--
-- Name: pages_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_created_at_idx ON public.pages USING btree (created_at);


--
-- Name: pages_hero_hero_media_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_hero_hero_media_idx ON public.pages USING btree (hero_media_id);


--
-- Name: pages_hero_links_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_hero_links_order_idx ON public.pages_hero_links USING btree (_order);


--
-- Name: pages_hero_links_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_hero_links_parent_id_idx ON public.pages_hero_links USING btree (_parent_id);


--
-- Name: pages_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX pages_locales_locale_parent_id_unique ON public.pages_locales USING btree (_locale, _parent_id);


--
-- Name: pages_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_locales_parent_id_idx ON public.pages_locales USING btree (_parent_id);


--
-- Name: pages_meta_meta_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_meta_meta_image_idx ON public.pages_locales USING btree (meta_image_id, _locale);


--
-- Name: pages_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_rels_categories_id_idx ON public.pages_rels USING btree (categories_id);


--
-- Name: pages_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_rels_order_idx ON public.pages_rels USING btree ("order");


--
-- Name: pages_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_rels_pages_id_idx ON public.pages_rels USING btree (pages_id);


--
-- Name: pages_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_rels_parent_idx ON public.pages_rels USING btree (parent_id);


--
-- Name: pages_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_rels_path_idx ON public.pages_rels USING btree (path);


--
-- Name: pages_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_rels_posts_id_idx ON public.pages_rels USING btree (posts_id);


--
-- Name: pages_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX pages_slug_idx ON public.pages USING btree (slug);


--
-- Name: pages_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX pages_updated_at_idx ON public.pages USING btree (updated_at);


--
-- Name: payload_folders_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_folders_created_at_idx ON public.payload_folders USING btree (created_at);


--
-- Name: payload_folders_folder_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_folders_folder_idx ON public.payload_folders USING btree (folder_id);


--
-- Name: payload_folders_folder_type_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_folders_folder_type_order_idx ON public.payload_folders_folder_type USING btree ("order");


--
-- Name: payload_folders_folder_type_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_folders_folder_type_parent_idx ON public.payload_folders_folder_type USING btree (parent_id);


--
-- Name: payload_folders_name_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_folders_name_idx ON public.payload_folders USING btree (name);


--
-- Name: payload_folders_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_folders_updated_at_idx ON public.payload_folders USING btree (updated_at);


--
-- Name: payload_jobs_completed_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_completed_at_idx ON public.payload_jobs USING btree (completed_at);


--
-- Name: payload_jobs_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_created_at_idx ON public.payload_jobs USING btree (created_at);


--
-- Name: payload_jobs_has_error_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_has_error_idx ON public.payload_jobs USING btree (has_error);


--
-- Name: payload_jobs_log_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_log_order_idx ON public.payload_jobs_log USING btree (_order);


--
-- Name: payload_jobs_log_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_log_parent_id_idx ON public.payload_jobs_log USING btree (_parent_id);


--
-- Name: payload_jobs_processing_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_processing_idx ON public.payload_jobs USING btree (processing);


--
-- Name: payload_jobs_queue_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_queue_idx ON public.payload_jobs USING btree (queue);


--
-- Name: payload_jobs_task_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_task_slug_idx ON public.payload_jobs USING btree (task_slug);


--
-- Name: payload_jobs_total_tried_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_total_tried_idx ON public.payload_jobs USING btree (total_tried);


--
-- Name: payload_jobs_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_updated_at_idx ON public.payload_jobs USING btree (updated_at);


--
-- Name: payload_jobs_wait_until_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_jobs_wait_until_idx ON public.payload_jobs USING btree (wait_until);


--
-- Name: payload_kv_key_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX payload_kv_key_idx ON public.payload_kv USING btree (key);


--
-- Name: payload_locked_documents_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_created_at_idx ON public.payload_locked_documents USING btree (created_at);


--
-- Name: payload_locked_documents_global_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_global_slug_idx ON public.payload_locked_documents USING btree (global_slug);


--
-- Name: payload_locked_documents_rels_announcements_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_announcements_id_idx ON public.payload_locked_documents_rels USING btree (announcements_id);


--
-- Name: payload_locked_documents_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_categories_id_idx ON public.payload_locked_documents_rels USING btree (categories_id);


--
-- Name: payload_locked_documents_rels_church_branches_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_church_branches_id_idx ON public.payload_locked_documents_rels USING btree (church_branches_id);


--
-- Name: payload_locked_documents_rels_events_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_events_id_idx ON public.payload_locked_documents_rels USING btree (events_id);


--
-- Name: payload_locked_documents_rels_form_submissions_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_form_submissions_id_idx ON public.payload_locked_documents_rels USING btree (form_submissions_id);


--
-- Name: payload_locked_documents_rels_forms_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_forms_id_idx ON public.payload_locked_documents_rels USING btree (forms_id);


--
-- Name: payload_locked_documents_rels_giving_records_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_giving_records_id_idx ON public.payload_locked_documents_rels USING btree (giving_records_id);


--
-- Name: payload_locked_documents_rels_media_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_media_id_idx ON public.payload_locked_documents_rels USING btree (media_id);


--
-- Name: payload_locked_documents_rels_ministries_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_ministries_id_idx ON public.payload_locked_documents_rels USING btree (ministries_id);


--
-- Name: payload_locked_documents_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_order_idx ON public.payload_locked_documents_rels USING btree ("order");


--
-- Name: payload_locked_documents_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_pages_id_idx ON public.payload_locked_documents_rels USING btree (pages_id);


--
-- Name: payload_locked_documents_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_parent_idx ON public.payload_locked_documents_rels USING btree (parent_id);


--
-- Name: payload_locked_documents_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_path_idx ON public.payload_locked_documents_rels USING btree (path);


--
-- Name: payload_locked_documents_rels_payload_folders_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_payload_folders_id_idx ON public.payload_locked_documents_rels USING btree (payload_folders_id);


--
-- Name: payload_locked_documents_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_posts_id_idx ON public.payload_locked_documents_rels USING btree (posts_id);


--
-- Name: payload_locked_documents_rels_prayer_requests_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_prayer_requests_id_idx ON public.payload_locked_documents_rels USING btree (prayer_requests_id);


--
-- Name: payload_locked_documents_rels_redirects_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_redirects_id_idx ON public.payload_locked_documents_rels USING btree (redirects_id);


--
-- Name: payload_locked_documents_rels_search_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_search_id_idx ON public.payload_locked_documents_rels USING btree (search_id);


--
-- Name: payload_locked_documents_rels_sermons_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_sermons_id_idx ON public.payload_locked_documents_rels USING btree (sermons_id);


--
-- Name: payload_locked_documents_rels_testimonies_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_testimonies_id_idx ON public.payload_locked_documents_rels USING btree (testimonies_id);


--
-- Name: payload_locked_documents_rels_users_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_rels_users_id_idx ON public.payload_locked_documents_rels USING btree (users_id);


--
-- Name: payload_locked_documents_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_locked_documents_updated_at_idx ON public.payload_locked_documents USING btree (updated_at);


--
-- Name: payload_migrations_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_migrations_created_at_idx ON public.payload_migrations USING btree (created_at);


--
-- Name: payload_migrations_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_migrations_updated_at_idx ON public.payload_migrations USING btree (updated_at);


--
-- Name: payload_preferences_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_preferences_created_at_idx ON public.payload_preferences USING btree (created_at);


--
-- Name: payload_preferences_key_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_preferences_key_idx ON public.payload_preferences USING btree (key);


--
-- Name: payload_preferences_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_preferences_rels_order_idx ON public.payload_preferences_rels USING btree ("order");


--
-- Name: payload_preferences_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_preferences_rels_parent_idx ON public.payload_preferences_rels USING btree (parent_id);


--
-- Name: payload_preferences_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_preferences_rels_path_idx ON public.payload_preferences_rels USING btree (path);


--
-- Name: payload_preferences_rels_users_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_preferences_rels_users_id_idx ON public.payload_preferences_rels USING btree (users_id);


--
-- Name: payload_preferences_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX payload_preferences_updated_at_idx ON public.payload_preferences USING btree (updated_at);


--
-- Name: posts__status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts__status_idx ON public.posts USING btree (_status);


--
-- Name: posts_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_created_at_idx ON public.posts USING btree (created_at);


--
-- Name: posts_hero_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_hero_image_idx ON public.posts USING btree (hero_image_id);


--
-- Name: posts_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX posts_locales_locale_parent_id_unique ON public.posts_locales USING btree (_locale, _parent_id);


--
-- Name: posts_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_locales_parent_id_idx ON public.posts_locales USING btree (_parent_id);


--
-- Name: posts_meta_meta_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_meta_meta_image_idx ON public.posts_locales USING btree (meta_image_id, _locale);


--
-- Name: posts_populated_authors_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_populated_authors_order_idx ON public.posts_populated_authors USING btree (_order);


--
-- Name: posts_populated_authors_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_populated_authors_parent_id_idx ON public.posts_populated_authors USING btree (_parent_id);


--
-- Name: posts_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_rels_categories_id_idx ON public.posts_rels USING btree (categories_id);


--
-- Name: posts_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_rels_order_idx ON public.posts_rels USING btree ("order");


--
-- Name: posts_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_rels_parent_idx ON public.posts_rels USING btree (parent_id);


--
-- Name: posts_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_rels_path_idx ON public.posts_rels USING btree (path);


--
-- Name: posts_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_rels_posts_id_idx ON public.posts_rels USING btree (posts_id);


--
-- Name: posts_rels_users_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_rels_users_id_idx ON public.posts_rels USING btree (users_id);


--
-- Name: posts_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX posts_slug_idx ON public.posts USING btree (slug);


--
-- Name: posts_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX posts_updated_at_idx ON public.posts USING btree (updated_at);


--
-- Name: prayer_requests_branch_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX prayer_requests_branch_idx ON public.prayer_requests USING btree (branch_id);


--
-- Name: prayer_requests_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX prayer_requests_created_at_idx ON public.prayer_requests USING btree (created_at);


--
-- Name: prayer_requests_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX prayer_requests_updated_at_idx ON public.prayer_requests USING btree (updated_at);


--
-- Name: radio_settings_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX radio_settings_locales_locale_parent_id_unique ON public.radio_settings_locales USING btree (_locale, _parent_id);


--
-- Name: radio_settings_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX radio_settings_locales_parent_id_idx ON public.radio_settings_locales USING btree (_parent_id);


--
-- Name: radio_settings_program_schedule_locales_locale_parent_id_uni; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX radio_settings_program_schedule_locales_locale_parent_id_uni ON public.radio_settings_program_schedule_locales USING btree (_locale, _parent_id);


--
-- Name: radio_settings_program_schedule_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX radio_settings_program_schedule_locales_parent_id_idx ON public.radio_settings_program_schedule_locales USING btree (_parent_id);


--
-- Name: radio_settings_program_schedule_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX radio_settings_program_schedule_order_idx ON public.radio_settings_program_schedule USING btree (_order);


--
-- Name: radio_settings_program_schedule_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX radio_settings_program_schedule_parent_id_idx ON public.radio_settings_program_schedule USING btree (_parent_id);


--
-- Name: redirects_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX redirects_created_at_idx ON public.redirects USING btree (created_at);


--
-- Name: redirects_from_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX redirects_from_idx ON public.redirects USING btree ("from");


--
-- Name: redirects_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX redirects_rels_order_idx ON public.redirects_rels USING btree ("order");


--
-- Name: redirects_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX redirects_rels_pages_id_idx ON public.redirects_rels USING btree (pages_id);


--
-- Name: redirects_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX redirects_rels_parent_idx ON public.redirects_rels USING btree (parent_id);


--
-- Name: redirects_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX redirects_rels_path_idx ON public.redirects_rels USING btree (path);


--
-- Name: redirects_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX redirects_rels_posts_id_idx ON public.redirects_rels USING btree (posts_id);


--
-- Name: redirects_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX redirects_updated_at_idx ON public.redirects USING btree (updated_at);


--
-- Name: search_categories_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_categories_order_idx ON public.search_categories USING btree (_order);


--
-- Name: search_categories_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_categories_parent_id_idx ON public.search_categories USING btree (_parent_id);


--
-- Name: search_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_created_at_idx ON public.search USING btree (created_at);


--
-- Name: search_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX search_locales_locale_parent_id_unique ON public.search_locales USING btree (_locale, _parent_id);


--
-- Name: search_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_locales_parent_id_idx ON public.search_locales USING btree (_parent_id);


--
-- Name: search_meta_meta_image_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_meta_meta_image_idx ON public.search USING btree (meta_image_id);


--
-- Name: search_rels_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_rels_order_idx ON public.search_rels USING btree ("order");


--
-- Name: search_rels_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_rels_parent_idx ON public.search_rels USING btree (parent_id);


--
-- Name: search_rels_path_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_rels_path_idx ON public.search_rels USING btree (path);


--
-- Name: search_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_rels_posts_id_idx ON public.search_rels USING btree (posts_id);


--
-- Name: search_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_slug_idx ON public.search USING btree (slug);


--
-- Name: search_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX search_updated_at_idx ON public.search USING btree (updated_at);


--
-- Name: sermons_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX sermons_created_at_idx ON public.sermons USING btree (created_at);


--
-- Name: sermons_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX sermons_locales_locale_parent_id_unique ON public.sermons_locales USING btree (_locale, _parent_id);


--
-- Name: sermons_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX sermons_locales_parent_id_idx ON public.sermons_locales USING btree (_parent_id);


--
-- Name: sermons_notes_pdf_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX sermons_notes_pdf_idx ON public.sermons USING btree (notes_pdf_id);


--
-- Name: sermons_preached_date_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX sermons_preached_date_idx ON public.sermons USING btree (preached_date);


--
-- Name: sermons_slug_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX sermons_slug_idx ON public.sermons USING btree (slug);


--
-- Name: sermons_thumbnail_banner_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX sermons_thumbnail_banner_idx ON public.sermons USING btree (thumbnail_banner_id);


--
-- Name: sermons_topics_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX sermons_topics_order_idx ON public.sermons_topics USING btree ("order");


--
-- Name: sermons_topics_parent_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX sermons_topics_parent_idx ON public.sermons_topics USING btree (parent_id);


--
-- Name: sermons_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX sermons_updated_at_idx ON public.sermons USING btree (updated_at);


--
-- Name: sermons_youtube_video_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX sermons_youtube_video_id_idx ON public.sermons USING btree (youtube_video_id);


--
-- Name: testimonies_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX testimonies_created_at_idx ON public.testimonies USING btree (created_at);


--
-- Name: testimonies_locales_locale_parent_id_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX testimonies_locales_locale_parent_id_unique ON public.testimonies_locales USING btree (_locale, _parent_id);


--
-- Name: testimonies_locales_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX testimonies_locales_parent_id_idx ON public.testimonies_locales USING btree (_parent_id);


--
-- Name: testimonies_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX testimonies_updated_at_idx ON public.testimonies USING btree (updated_at);


--
-- Name: users_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX users_created_at_idx ON public.users USING btree (created_at);


--
-- Name: users_email_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX users_email_idx ON public.users USING btree (email);


--
-- Name: users_sessions_order_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX users_sessions_order_idx ON public.users_sessions USING btree (_order);


--
-- Name: users_sessions_parent_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX users_sessions_parent_id_idx ON public.users_sessions USING btree (_parent_id);


--
-- Name: users_updated_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX users_updated_at_idx ON public.users USING btree (updated_at);


--
-- Name: _pages_v_blocks_archive _pages_v_blocks_archive_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_archive
    ADD CONSTRAINT _pages_v_blocks_archive_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_content_columns _pages_v_blocks_content_columns_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_content_columns
    ADD CONSTRAINT _pages_v_blocks_content_columns_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_content(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_content _pages_v_blocks_content_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_content
    ADD CONSTRAINT _pages_v_blocks_content_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_cta_links _pages_v_blocks_cta_links_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_cta_links
    ADD CONSTRAINT _pages_v_blocks_cta_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_cta(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_cta _pages_v_blocks_cta_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_cta
    ADD CONSTRAINT _pages_v_blocks_cta_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_form_block _pages_v_blocks_form_block_form_id_forms_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_form_block
    ADD CONSTRAINT _pages_v_blocks_form_block_form_id_forms_id_fk FOREIGN KEY (form_id) REFERENCES public.forms(id) ON DELETE SET NULL;


--
-- Name: _pages_v_blocks_form_block _pages_v_blocks_form_block_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_form_block
    ADD CONSTRAINT _pages_v_blocks_form_block_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_media_block _pages_v_blocks_media_block_media_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_media_block
    ADD CONSTRAINT _pages_v_blocks_media_block_media_id_media_id_fk FOREIGN KEY (media_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _pages_v_blocks_media_block _pages_v_blocks_media_block_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_media_block
    ADD CONSTRAINT _pages_v_blocks_media_block_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_locales _pages_v_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_locales
    ADD CONSTRAINT _pages_v_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_locales _pages_v_locales_version_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_locales
    ADD CONSTRAINT _pages_v_locales_version_meta_image_id_media_id_fk FOREIGN KEY (version_meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_parent_id_pages_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_parent_id_pages_id_fk FOREIGN KEY (parent_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v_rels _pages_v_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: _pages_v_rels _pages_v_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: _pages_v_rels _pages_v_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_rels _pages_v_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: _pages_v_version_hero_links _pages_v_version_hero_links_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v_version_hero_links
    ADD CONSTRAINT _pages_v_version_hero_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v _pages_v_version_hero_media_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_hero_media_id_media_id_fk FOREIGN KEY (version_hero_media_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _posts_v_locales _posts_v_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_locales
    ADD CONSTRAINT _posts_v_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._posts_v(id) ON DELETE CASCADE;


--
-- Name: _posts_v_locales _posts_v_locales_version_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_locales
    ADD CONSTRAINT _posts_v_locales_version_meta_image_id_media_id_fk FOREIGN KEY (version_meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _posts_v _posts_v_parent_id_posts_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v
    ADD CONSTRAINT _posts_v_parent_id_posts_id_fk FOREIGN KEY (parent_id) REFERENCES public.posts(id) ON DELETE SET NULL;


--
-- Name: _posts_v_rels _posts_v_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: _posts_v_rels _posts_v_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public._posts_v(id) ON DELETE CASCADE;


--
-- Name: _posts_v_rels _posts_v_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: _posts_v_rels _posts_v_rels_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: _posts_v _posts_v_version_hero_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v
    ADD CONSTRAINT _posts_v_version_hero_image_id_media_id_fk FOREIGN KEY (version_hero_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _posts_v_version_populated_authors _posts_v_version_populated_authors_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._posts_v_version_populated_authors
    ADD CONSTRAINT _posts_v_version_populated_authors_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._posts_v(id) ON DELETE CASCADE;


--
-- Name: announcements announcements_branch_id_church_branches_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.announcements
    ADD CONSTRAINT announcements_branch_id_church_branches_id_fk FOREIGN KEY (branch_id) REFERENCES public.church_branches(id) ON DELETE SET NULL;


--
-- Name: announcements_locales announcements_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.announcements_locales
    ADD CONSTRAINT announcements_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.announcements(id) ON DELETE CASCADE;


--
-- Name: categories_breadcrumbs categories_breadcrumbs_doc_id_categories_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categories_breadcrumbs
    ADD CONSTRAINT categories_breadcrumbs_doc_id_categories_id_fk FOREIGN KEY (doc_id) REFERENCES public.categories(id) ON DELETE SET NULL;


--
-- Name: categories_breadcrumbs categories_breadcrumbs_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categories_breadcrumbs
    ADD CONSTRAINT categories_breadcrumbs_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: categories categories_parent_id_categories_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_parent_id_categories_id_fk FOREIGN KEY (parent_id) REFERENCES public.categories(id) ON DELETE SET NULL;


--
-- Name: church_branches church_branches_hero_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches
    ADD CONSTRAINT church_branches_hero_image_id_media_id_fk FOREIGN KEY (hero_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: church_branches_locales church_branches_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches_locales
    ADD CONSTRAINT church_branches_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_branches(id) ON DELETE CASCADE;


--
-- Name: church_branches_service_times_locales church_branches_service_times_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches_service_times_locales
    ADD CONSTRAINT church_branches_service_times_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_branches_service_times(id) ON DELETE CASCADE;


--
-- Name: church_branches_service_times church_branches_service_times_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_branches_service_times
    ADD CONSTRAINT church_branches_service_times_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_branches(id) ON DELETE CASCADE;


--
-- Name: church_settings_giving_projects_locales church_settings_giving_projects_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_giving_projects_locales
    ADD CONSTRAINT church_settings_giving_projects_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings_giving_projects(id) ON DELETE CASCADE;


--
-- Name: church_settings_giving_projects church_settings_giving_projects_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_giving_projects
    ADD CONSTRAINT church_settings_giving_projects_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings(id) ON DELETE CASCADE;


--
-- Name: church_settings_locales church_settings_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_locales
    ADD CONSTRAINT church_settings_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings(id) ON DELETE CASCADE;


--
-- Name: church_settings_ministry_objectives_locales church_settings_ministry_objectives_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_ministry_objectives_locales
    ADD CONSTRAINT church_settings_ministry_objectives_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings_ministry_objectives(id) ON DELETE CASCADE;


--
-- Name: church_settings_ministry_objectives church_settings_ministry_objectives_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_ministry_objectives
    ADD CONSTRAINT church_settings_ministry_objectives_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings(id) ON DELETE CASCADE;


--
-- Name: church_settings church_settings_pastor_welcome_pastor_photo_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings
    ADD CONSTRAINT church_settings_pastor_welcome_pastor_photo_id_media_id_fk FOREIGN KEY (pastor_welcome_pastor_photo_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: church_settings_pillars_of_faith_locales church_settings_pillars_of_faith_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_pillars_of_faith_locales
    ADD CONSTRAINT church_settings_pillars_of_faith_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings_pillars_of_faith(id) ON DELETE CASCADE;


--
-- Name: church_settings_pillars_of_faith church_settings_pillars_of_faith_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_pillars_of_faith
    ADD CONSTRAINT church_settings_pillars_of_faith_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings(id) ON DELETE CASCADE;


--
-- Name: church_settings_statement_of_faith_locales church_settings_statement_of_faith_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_statement_of_faith_locales
    ADD CONSTRAINT church_settings_statement_of_faith_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings_statement_of_faith(id) ON DELETE CASCADE;


--
-- Name: church_settings_statement_of_faith church_settings_statement_of_faith_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.church_settings_statement_of_faith
    ADD CONSTRAINT church_settings_statement_of_faith_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.church_settings(id) ON DELETE CASCADE;


--
-- Name: events events_branch_id_church_branches_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_branch_id_church_branches_id_fk FOREIGN KEY (branch_id) REFERENCES public.church_branches(id) ON DELETE SET NULL;


--
-- Name: events events_cover_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_cover_image_id_media_id_fk FOREIGN KEY (cover_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: events_locales events_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events_locales
    ADD CONSTRAINT events_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- Name: footer_nav_items footer_nav_items_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer_nav_items
    ADD CONSTRAINT footer_nav_items_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.footer(id) ON DELETE CASCADE;


--
-- Name: footer_rels footer_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer_rels
    ADD CONSTRAINT footer_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: footer_rels footer_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer_rels
    ADD CONSTRAINT footer_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.footer(id) ON DELETE CASCADE;


--
-- Name: footer_rels footer_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.footer_rels
    ADD CONSTRAINT footer_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: form_submissions form_submissions_form_id_forms_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.form_submissions
    ADD CONSTRAINT form_submissions_form_id_forms_id_fk FOREIGN KEY (form_id) REFERENCES public.forms(id) ON DELETE SET NULL;


--
-- Name: form_submissions_submission_data form_submissions_submission_data_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.form_submissions_submission_data
    ADD CONSTRAINT form_submissions_submission_data_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.form_submissions(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_checkbox_locales forms_blocks_checkbox_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_checkbox_locales
    ADD CONSTRAINT forms_blocks_checkbox_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_checkbox(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_checkbox forms_blocks_checkbox_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_checkbox
    ADD CONSTRAINT forms_blocks_checkbox_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_country_locales forms_blocks_country_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_country_locales
    ADD CONSTRAINT forms_blocks_country_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_country(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_country forms_blocks_country_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_country
    ADD CONSTRAINT forms_blocks_country_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_email_locales forms_blocks_email_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_email_locales
    ADD CONSTRAINT forms_blocks_email_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_email(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_email forms_blocks_email_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_email
    ADD CONSTRAINT forms_blocks_email_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_message_locales forms_blocks_message_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_message_locales
    ADD CONSTRAINT forms_blocks_message_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_message(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_message forms_blocks_message_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_message
    ADD CONSTRAINT forms_blocks_message_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_number_locales forms_blocks_number_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_number_locales
    ADD CONSTRAINT forms_blocks_number_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_number(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_number forms_blocks_number_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_number
    ADD CONSTRAINT forms_blocks_number_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_select_locales forms_blocks_select_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select_locales
    ADD CONSTRAINT forms_blocks_select_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_select(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_select_options_locales forms_blocks_select_options_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select_options_locales
    ADD CONSTRAINT forms_blocks_select_options_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_select_options(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_select_options forms_blocks_select_options_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select_options
    ADD CONSTRAINT forms_blocks_select_options_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_select(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_select forms_blocks_select_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_select
    ADD CONSTRAINT forms_blocks_select_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_state_locales forms_blocks_state_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_state_locales
    ADD CONSTRAINT forms_blocks_state_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_state(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_state forms_blocks_state_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_state
    ADD CONSTRAINT forms_blocks_state_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_text_locales forms_blocks_text_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_text_locales
    ADD CONSTRAINT forms_blocks_text_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_text(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_text forms_blocks_text_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_text
    ADD CONSTRAINT forms_blocks_text_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_textarea_locales forms_blocks_textarea_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_textarea_locales
    ADD CONSTRAINT forms_blocks_textarea_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_textarea(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_textarea forms_blocks_textarea_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_blocks_textarea
    ADD CONSTRAINT forms_blocks_textarea_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_emails_locales forms_emails_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_emails_locales
    ADD CONSTRAINT forms_emails_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_emails(id) ON DELETE CASCADE;


--
-- Name: forms_emails forms_emails_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_emails
    ADD CONSTRAINT forms_emails_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_locales forms_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forms_locales
    ADD CONSTRAINT forms_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: header_nav_items header_nav_items_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header_nav_items
    ADD CONSTRAINT header_nav_items_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.header(id) ON DELETE CASCADE;


--
-- Name: header_rels header_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header_rels
    ADD CONSTRAINT header_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: header_rels header_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header_rels
    ADD CONSTRAINT header_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.header(id) ON DELETE CASCADE;


--
-- Name: header_rels header_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.header_rels
    ADD CONSTRAINT header_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: media media_folder_id_payload_folders_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.media
    ADD CONSTRAINT media_folder_id_payload_folders_id_fk FOREIGN KEY (folder_id) REFERENCES public.payload_folders(id) ON DELETE SET NULL;


--
-- Name: ministries ministries_cover_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ministries
    ADD CONSTRAINT ministries_cover_image_id_media_id_fk FOREIGN KEY (cover_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: ministries_locales ministries_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ministries_locales
    ADD CONSTRAINT ministries_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.ministries(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_archive pages_blocks_archive_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_archive
    ADD CONSTRAINT pages_blocks_archive_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_content_columns pages_blocks_content_columns_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_content_columns
    ADD CONSTRAINT pages_blocks_content_columns_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_content(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_content pages_blocks_content_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_content
    ADD CONSTRAINT pages_blocks_content_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_cta_links pages_blocks_cta_links_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_cta_links
    ADD CONSTRAINT pages_blocks_cta_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_cta(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_cta pages_blocks_cta_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_cta
    ADD CONSTRAINT pages_blocks_cta_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_form_block pages_blocks_form_block_form_id_forms_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_form_block
    ADD CONSTRAINT pages_blocks_form_block_form_id_forms_id_fk FOREIGN KEY (form_id) REFERENCES public.forms(id) ON DELETE SET NULL;


--
-- Name: pages_blocks_form_block pages_blocks_form_block_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_form_block
    ADD CONSTRAINT pages_blocks_form_block_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_media_block pages_blocks_media_block_media_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_media_block
    ADD CONSTRAINT pages_blocks_media_block_media_id_media_id_fk FOREIGN KEY (media_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: pages_blocks_media_block pages_blocks_media_block_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_media_block
    ADD CONSTRAINT pages_blocks_media_block_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_hero_links pages_hero_links_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_hero_links
    ADD CONSTRAINT pages_hero_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages pages_hero_media_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_hero_media_id_media_id_fk FOREIGN KEY (hero_media_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: pages_locales pages_locales_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_locales
    ADD CONSTRAINT pages_locales_meta_image_id_media_id_fk FOREIGN KEY (meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: pages_locales pages_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_locales
    ADD CONSTRAINT pages_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_rels pages_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: pages_rels pages_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_rels pages_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_rels pages_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: payload_folders payload_folders_folder_id_payload_folders_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_folders
    ADD CONSTRAINT payload_folders_folder_id_payload_folders_id_fk FOREIGN KEY (folder_id) REFERENCES public.payload_folders(id) ON DELETE SET NULL;


--
-- Name: payload_folders_folder_type payload_folders_folder_type_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_folders_folder_type
    ADD CONSTRAINT payload_folders_folder_type_parent_fk FOREIGN KEY (parent_id) REFERENCES public.payload_folders(id) ON DELETE CASCADE;


--
-- Name: payload_jobs_log payload_jobs_log_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_jobs_log
    ADD CONSTRAINT payload_jobs_log_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.payload_jobs(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_announcements_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_announcements_fk FOREIGN KEY (announcements_id) REFERENCES public.announcements(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_church_branches_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_church_branches_fk FOREIGN KEY (church_branches_id) REFERENCES public.church_branches(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_events_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_events_fk FOREIGN KEY (events_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_form_submissions_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_form_submissions_fk FOREIGN KEY (form_submissions_id) REFERENCES public.form_submissions(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_forms_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_forms_fk FOREIGN KEY (forms_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_giving_records_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_giving_records_fk FOREIGN KEY (giving_records_id) REFERENCES public.giving_records(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_media_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_media_fk FOREIGN KEY (media_id) REFERENCES public.media(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_ministries_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_ministries_fk FOREIGN KEY (ministries_id) REFERENCES public.ministries(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.payload_locked_documents(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_payload_folders_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_payload_folders_fk FOREIGN KEY (payload_folders_id) REFERENCES public.payload_folders(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_prayer_requests_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_prayer_requests_fk FOREIGN KEY (prayer_requests_id) REFERENCES public.prayer_requests(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_redirects_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_redirects_fk FOREIGN KEY (redirects_id) REFERENCES public.redirects(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_search_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_search_fk FOREIGN KEY (search_id) REFERENCES public.search(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_sermons_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_sermons_fk FOREIGN KEY (sermons_id) REFERENCES public.sermons(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_testimonies_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_testimonies_fk FOREIGN KEY (testimonies_id) REFERENCES public.testimonies(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: payload_preferences_rels payload_preferences_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.payload_preferences(id) ON DELETE CASCADE;


--
-- Name: payload_preferences_rels payload_preferences_rels_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: posts posts_hero_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_hero_image_id_media_id_fk FOREIGN KEY (hero_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: posts_locales posts_locales_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_locales
    ADD CONSTRAINT posts_locales_meta_image_id_media_id_fk FOREIGN KEY (meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: posts_locales posts_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_locales
    ADD CONSTRAINT posts_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: posts_populated_authors posts_populated_authors_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_populated_authors
    ADD CONSTRAINT posts_populated_authors_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: posts_rels posts_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: posts_rels posts_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: posts_rels posts_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: posts_rels posts_rels_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: prayer_requests prayer_requests_branch_id_church_branches_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prayer_requests
    ADD CONSTRAINT prayer_requests_branch_id_church_branches_id_fk FOREIGN KEY (branch_id) REFERENCES public.church_branches(id) ON DELETE SET NULL;


--
-- Name: radio_settings_locales radio_settings_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings_locales
    ADD CONSTRAINT radio_settings_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.radio_settings(id) ON DELETE CASCADE;


--
-- Name: radio_settings_program_schedule_locales radio_settings_program_schedule_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings_program_schedule_locales
    ADD CONSTRAINT radio_settings_program_schedule_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.radio_settings_program_schedule(id) ON DELETE CASCADE;


--
-- Name: radio_settings_program_schedule radio_settings_program_schedule_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.radio_settings_program_schedule
    ADD CONSTRAINT radio_settings_program_schedule_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.radio_settings(id) ON DELETE CASCADE;


--
-- Name: redirects_rels redirects_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.redirects_rels
    ADD CONSTRAINT redirects_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: redirects_rels redirects_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.redirects_rels
    ADD CONSTRAINT redirects_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.redirects(id) ON DELETE CASCADE;


--
-- Name: redirects_rels redirects_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.redirects_rels
    ADD CONSTRAINT redirects_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: search_categories search_categories_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_categories
    ADD CONSTRAINT search_categories_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.search(id) ON DELETE CASCADE;


--
-- Name: search_locales search_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_locales
    ADD CONSTRAINT search_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.search(id) ON DELETE CASCADE;


--
-- Name: search search_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search
    ADD CONSTRAINT search_meta_image_id_media_id_fk FOREIGN KEY (meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: search_rels search_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_rels
    ADD CONSTRAINT search_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.search(id) ON DELETE CASCADE;


--
-- Name: search_rels search_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.search_rels
    ADD CONSTRAINT search_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: sermons_locales sermons_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons_locales
    ADD CONSTRAINT sermons_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.sermons(id) ON DELETE CASCADE;


--
-- Name: sermons sermons_notes_pdf_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons
    ADD CONSTRAINT sermons_notes_pdf_id_media_id_fk FOREIGN KEY (notes_pdf_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: sermons sermons_thumbnail_banner_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons
    ADD CONSTRAINT sermons_thumbnail_banner_id_media_id_fk FOREIGN KEY (thumbnail_banner_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: sermons_topics sermons_topics_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sermons_topics
    ADD CONSTRAINT sermons_topics_parent_fk FOREIGN KEY (parent_id) REFERENCES public.sermons(id) ON DELETE CASCADE;


--
-- Name: testimonies_locales testimonies_locales_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.testimonies_locales
    ADD CONSTRAINT testimonies_locales_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.testimonies(id) ON DELETE CASCADE;


--
-- Name: users_sessions users_sessions_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users_sessions
    ADD CONSTRAINT users_sessions_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict OsvQzckhoKBlZPeUd73cxYIlEcwdjrLa901RreBJz2Wa7oBd9PZ3gz03LkcdjSN

