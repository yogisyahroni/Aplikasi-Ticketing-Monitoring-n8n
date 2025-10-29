-- Database Schema for Ticketing & Monitoring Application

-- Create extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (for agents and admins)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('agent', 'admin')), -- Peran pengguna
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Broadcast logs table
CREATE TABLE broadcast_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_number VARCHAR(50) NOT NULL,
    consignee_phone VARCHAR(30),
    status VARCHAR(20) NOT NULL CHECK (status IN ('success', 'failed', 'pending')),
    message_content TEXT, -- Isi pesan yang dikirim
    error_message TEXT, -- Diisi jika status = 'failed'
    broadcast_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Create index for broadcast logs
CREATE INDEX idx_broadcast_logs_tracking_number ON broadcast_logs(tracking_number);

-- Enum types for tickets
CREATE TYPE ticket_status AS ENUM ('open', 'pending', 'on_hold', 'closed');
CREATE TYPE ticket_priority AS ENUM ('low', 'medium', 'high', 'urgent');

-- Tickets table
CREATE TABLE tickets (
    id BIGSERIAL PRIMARY KEY, -- ID tiket yang mudah dibaca (1, 2, 3...)
    ticket_uid VARCHAR(30) UNIQUE NOT NULL, -- ID tiket yang ramah (misal: "CS-2024-0001")
    tracking_number VARCHAR(50), -- Nomor resi/AWB terkait
    customer_phone VARCHAR(30),
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL, -- Deskripsi awal masalah
    status ticket_status DEFAULT 'open',
    priority ticket_priority DEFAULT 'medium',
    
    -- Relasi ke agen yang menangani
    assigned_to_user_id UUID,
    
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    closed_at TIMESTAMPTZ, -- Waktu tiket ditutup
    
    FOREIGN KEY (assigned_to_user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Create indexes for tickets
CREATE INDEX idx_tickets_tracking_number ON tickets(tracking_number);
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_assigned_to ON tickets(assigned_to_user_id);

-- Ticket comments table (for internal notes and customer replies)
CREATE TABLE ticket_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_id BIGINT NOT NULL,
    user_id UUID, -- Agen yang membuat komentar
    comment_text TEXT NOT NULL,
    is_internal_note BOOLEAN DEFAULT TRUE, -- (TRUE = Catatan internal, FALSE = Balasan ke customer)
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (ticket_id) REFERENCES tickets(id) ON DELETE CASCADE, -- Hapus komentar jika tiket dihapus
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Dashboard aggregation table
CREATE TABLE dashboard_summary (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    metric_name VARCHAR(100) NOT NULL,
    metric_value INTEGER NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Function and trigger to update 'updated_at' for tickets
CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_timestamp_tickets
BEFORE UPDATE ON tickets
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();