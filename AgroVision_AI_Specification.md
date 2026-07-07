# AgroVision AI - Project Specification & Implementation Roadmap

> [!TIP]
> **Portfolio Positioning**
> AgroVision AI is designed as a production-grade agriculture intelligence platform. It goes beyond simple image classification by integrating real-world farming workflows—field management, localized weather-based risk assessment, actionable treatment plans, and AI-driven analytics.

## 1. System Architecture

The platform uses a microservices-inspired architecture separating the main business logic (Node.js) from the computationally heavy AI inference (Python).

```mermaid
graph TD
    %% Clients
    Client[Web/Mobile App - React/Tailwind]
    
    %% External Services
    WeatherAPI[Weather Data API - OpenWeather]
    CloudStorage[Image Storage - Cloudinary/Firebase]
    
    %% Backend Services
    NodeBackend[Main API - Node.js/Express]
    PythonAI[AI Inference API - FastAPI]
    
    %% Databases
    DB[(MongoDB Atlas)]
    
    %% Connections
    Client <-->|REST APIs / JSON| NodeBackend
    Client -->|Direct Upload| CloudStorage
    Client <-->|Voice Commands / Web Speech API| NodeBackend
    NodeBackend <-->|Fetch Image / Predict| PythonAI
    NodeBackend <-->|Weather Data| WeatherAPI
    NodeBackend <-->|Read/Write| DB
    PythonAI -->|Load Model| MLModel((TensorFlow/PyTorch Model))
    
    %% Styling
    classDef frontend fill:#61dafb,stroke:#333,stroke-width:2px;
    classDef backend fill:#8cc84b,stroke:#333,stroke-width:2px;
    classDef ai fill:#3776ab,stroke:#333,stroke-width:2px;
    classDef db fill:#47a248,stroke:#333,stroke-width:2px;
    classDef external fill:#f9a826,stroke:#333,stroke-width:2px;
    
    class Client frontend;
    class NodeBackend backend;
    class PythonAI ai;
    class DB db;
    class WeatherAPI,CloudStorage external;
```

## 2. Database Schema (MongoDB)

Flexible document-based schema optimized for read-heavy farm dashboards and hierarchical field data.

```mermaid
erDiagram
    USER ||--o{ FARM : owns
    USER ||--o{ MARKETPLACE_LISTING : sells
    FARM ||--o{ FIELD : contains
    FIELD ||--o{ CROP_HISTORY : tracks
    FIELD ||--o{ DISEASE_RECORD : logs
    DISEASE_RECORD ||--o{ TREATMENT_LOG : requires
    FIELD ||--o{ MARKETPLACE_LISTING : sources
    
    USER {
        ObjectId id
        string name
        string email
        string password_hash
        string preferred_language
        string role
    }
    
    FARM {
        ObjectId id
        ObjectId user_id
        string name
        object location "lat, long for weather"
        float total_area
    }
    
    FIELD {
        ObjectId id
        ObjectId farm_id
        string name
        string current_crop
        date planting_date
        float area
    }
    
    DISEASE_RECORD {
        ObjectId id
        ObjectId field_id
        string image_url
        string predicted_disease
        float confidence_score
        string severity
        date detected_at
        boolean is_resolved
    }
    
    TREATMENT_LOG {
        ObjectId id
        ObjectId disease_record_id
        string treatment_type "organic/chemical"
        string description
        string dosage
        date applied_at
        boolean next_reminder
    }
    
    MARKETPLACE_LISTING {
        ObjectId id
        ObjectId user_id
        ObjectId field_id
        string crop_type
        float predicted_yield_tons
        float price_per_ton
        date estimated_harvest_date
        string status "active/sold"
    }
```

## 3. API Endpoint Specifications

### Authentication & User Management (Node.js)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register a new farmer account |
| POST | `/api/v1/auth/login` | Authenticate and receive JWT |

### Farm, Field & Marketplace (Node.js)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/farms` | List all farms for logged-in user |
| POST | `/api/v1/farms` | Create a new farm location |
| GET | `/api/v1/fields`| Get fields |
| GET | `/api/v1/marketplace` | List available crops for buyers |
| POST | `/api/v1/marketplace/predict-yield` | Calls AI service to predict harvest volume |

### Disease Intelligence & AI (Node.js -> FastAPI)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/scan/upload` | Upload image to Cloudinary, get URL |
| POST | `/api/v1/scan/analyze` | Send image URL to Python AI for inference |
| GET | `/api/v1/treatments/:diseaseId` | Get organic/chemical treatment plans |

### Analytics & AI Assistant (Node.js)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/weather/risk` | Get weather data + humidity-based disease risk |
| POST | `/api/v1/chat/ask` | RAG-based AI chat for farmer Q&A |
| POST | `/api/v1/voice/command` | Process transcribed voice commands (Tamil/Eng) |

## 4. Feature Implementation Priority

### Phase 1: MVP (Minimum Viable Product)
- User Authentication (JWT)
- Image capture/upload to Cloud Storage
- Core AI Disease Classification (FastAPI integration)
- Farm/Field CRUD operations

### Phase 2: Core Platform Depth
- Actionable Treatment Plans (organic vs. chemical, dosages)
- Weather API integration (OpenWeather) for basic conditions

### Phase 3: Advanced & "Wow" Features (Portfolio Differentiators)
- **Yield Prediction & B2B Marketplace**: Allow farmers to list predicted yields to buyers.
- **Voice-Activated Farm Assistant**: Process multi-language voice commands via RAG.
- **Disease Heatmap**: Map visualization of nearby reported diseases.

## 5. AI Model Integration Strategy
1. **Disease Detection**: MobileNetV2 trained on PlantVillage. Deployed on FastAPI.
2. **Yield Prediction**: Multiple Linear Regression/XGBoost taking crop, area, and disease history to predict harvest volume.
3. **Voice/RAG**: Whisper (or Web Speech API) for Speech-to-Text -> LLM (Gemini/OpenAI) with vector DB containing agricultural best practices.

## 6. UI/UX Flow (Core User Journeys)
1. **Dashboard Home**: Overview of Farm Health Score, current weather widgets, and active alerts.
2. **Scan Flow**: Floating Action Button -> Camera UI -> Results -> Treatment Plan.
3. **Marketplace Flow**: Farmer views Field -> "Predict Yield" -> "List on Marketplace". Buyer browses active listings.
4. **Voice Flow**: Tap microphone icon -> Speak -> System processes and responds via TTS.

## 7. Deployment Strategy
- **Frontend**: Vercel/Netlify
- **Backend API**: Render/Railway
- **AI Inference (FastAPI)**: Render (Dockerized)
- **Database**: MongoDB Atlas

## 8. Project Timeline (10-Week Roadmap)
*(Timeline remains unchanged, packing new features into Advanced Phases).*
