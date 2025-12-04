-- Vista Livre Real Estate - Initial Schema
-- Migracao criada para o sistema imobiliario

-- Enum para tipo de transacao
CREATE TYPE property_transaction_type AS ENUM ('venda', 'aluguel');

-- Enum para subtipo de imovel
CREATE TYPE property_subtype AS ENUM ('apartamento', 'casa', 'studio', 'cobertura', 'comercial', 'terreno');

-- Enum para status do imovel
CREATE TYPE property_status AS ENUM ('disponivel', 'reservado', 'vendido', 'alugado', 'inativo');

-- Tabela de imoveis
CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    location VARCHAR(255) NOT NULL,
    address VARCHAR(500),
    neighborhood VARCHAR(100),
    city VARCHAR(100) DEFAULT 'Sao Paulo',
    state VARCHAR(2) DEFAULT 'SP',
    zip_code VARCHAR(10),

    -- Valores
    price DECIMAL(15, 2) NOT NULL,
    condo_price DECIMAL(10, 2) DEFAULT 0,
    iptu_price DECIMAL(10, 2) DEFAULT 0,

    -- Caracteristicas
    beds INTEGER NOT NULL DEFAULT 0,
    baths INTEGER NOT NULL DEFAULT 0,
    area DECIMAL(10, 2) NOT NULL,
    parking_spots INTEGER DEFAULT 0,

    -- Tipo
    transaction_type property_transaction_type NOT NULL DEFAULT 'venda',
    subtype property_subtype NOT NULL DEFAULT 'apartamento',
    status property_status NOT NULL DEFAULT 'disponivel',

    -- Imagens
    image_url TEXT,
    images TEXT[] DEFAULT '{}',

    -- Flags
    is_featured BOOLEAN DEFAULT FALSE,
    accepts_pets BOOLEAN DEFAULT FALSE,
    has_elevator BOOLEAN DEFAULT FALSE,
    has_pool BOOLEAN DEFAULT FALSE,
    has_gym BOOLEAN DEFAULT FALSE,
    has_24h_security BOOLEAN DEFAULT FALSE,

    -- Metadados
    external_id VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    published_at TIMESTAMPTZ,

    -- Relacionamentos
    owner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Tabela de comodidades
CREATE TABLE amenities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    icon VARCHAR(50),
    category VARCHAR(50) DEFAULT 'geral',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de relacionamento imoveis-comodidades
CREATE TABLE property_amenities (
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    amenity_id UUID REFERENCES amenities(id) ON DELETE CASCADE,
    PRIMARY KEY (property_id, amenity_id)
);

-- Tabela de favoritos dos usuarios
CREATE TABLE user_favorites (
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, property_id)
);

-- Tabela de buscas salvas
CREATE TABLE saved_searches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name VARCHAR(100),
    filters JSONB NOT NULL DEFAULT '{}',
    notify_new_matches BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de contatos/leads
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20) NOT NULL,
    message TEXT,
    source VARCHAR(50) DEFAULT 'website',
    status VARCHAR(50) DEFAULT 'new',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    contacted_at TIMESTAMPTZ
);

-- Indices para performance
CREATE INDEX idx_properties_location ON properties(location);
CREATE INDEX idx_properties_city ON properties(city);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_transaction_type ON properties(transaction_type);
CREATE INDEX idx_properties_subtype ON properties(subtype);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_is_featured ON properties(is_featured);
CREATE INDEX idx_properties_beds ON properties(beds);
CREATE INDEX idx_properties_area ON properties(area);
CREATE INDEX idx_properties_created_at ON properties(created_at DESC);
CREATE INDEX idx_leads_property_id ON leads(property_id);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_properties_updated_at
    BEFORE UPDATE ON properties
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_saved_searches_updated_at
    BEFORE UPDATE ON saved_searches
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS)
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_searches ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Politicas RLS para properties (imoveis sao publicos para leitura)
CREATE POLICY "Properties are viewable by everyone"
    ON properties FOR SELECT
    USING (status != 'inativo');

CREATE POLICY "Authenticated users can insert properties"
    ON properties FOR INSERT
    TO authenticated
    WITH CHECK (true);

CREATE POLICY "Users can update own properties"
    ON properties FOR UPDATE
    TO authenticated
    USING (owner_id = auth.uid());

-- Politicas RLS para amenities (publicas para leitura)
CREATE POLICY "Amenities are viewable by everyone"
    ON amenities FOR SELECT
    USING (true);

-- Politicas RLS para property_amenities (publicas para leitura)
CREATE POLICY "Property amenities are viewable by everyone"
    ON property_amenities FOR SELECT
    USING (true);

-- Politicas RLS para user_favorites
CREATE POLICY "Users can view own favorites"
    ON user_favorites FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "Users can insert own favorites"
    ON user_favorites FOR INSERT
    TO authenticated
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own favorites"
    ON user_favorites FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());

-- Politicas RLS para saved_searches
CREATE POLICY "Users can view own saved searches"
    ON saved_searches FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "Users can insert own saved searches"
    ON saved_searches FOR INSERT
    TO authenticated
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own saved searches"
    ON saved_searches FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "Users can delete own saved searches"
    ON saved_searches FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());

-- Politicas RLS para leads (qualquer um pode criar, so autenticados podem ver)
CREATE POLICY "Anyone can create leads"
    ON leads FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Authenticated users can view leads"
    ON leads FOR SELECT
    TO authenticated
    USING (true);

-- Inserir algumas comodidades padrao
INSERT INTO amenities (name, icon, category) VALUES
    ('Elevador', 'elevator', 'infraestrutura'),
    ('Portaria 24h', 'shield', 'seguranca'),
    ('Piscina', 'pool', 'lazer'),
    ('Academia', 'dumbbell', 'lazer'),
    ('Churrasqueira', 'flame', 'lazer'),
    ('Salao de Festas', 'party-popper', 'lazer'),
    ('Playground', 'baby', 'lazer'),
    ('Quadra Poliesportiva', 'activity', 'lazer'),
    ('Brinquedoteca', 'toy-brick', 'lazer'),
    ('Sala de Massagem', 'heart', 'lazer'),
    ('Salao Gourmet', 'chef-hat', 'lazer'),
    ('Varanda', 'layout', 'caracteristicas'),
    ('Aceita Pet', 'paw-print', 'caracteristicas'),
    ('Ar Condicionado', 'wind', 'caracteristicas'),
    ('Mobiliado', 'sofa', 'caracteristicas');
