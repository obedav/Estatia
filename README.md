# 🏠 Estatia - AI-Powered Real Estate Platform

> Transform real estate interactions with intelligent conversations, seamless property management, and data-driven insights.

[![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?style=flat-square&logo=dotnet)](https://dotnet.microsoft.com/)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

## 🌟 Overview

Estatia is a full-stack real estate platform that combines AI-powered conversations with comprehensive property management. Built for real estate professionals who want to scale their operations while delivering personalized service.

## ✨ Key Features

- 🤖 **AI-Powered Chatbot** - OpenAI integration for intelligent property inquiries
- 📊 **Analytics Dashboard** - Real-time metrics and performance tracking
- 🏠 **Property Management** - Complete CRUD operations with image uploads
- 💼 **Lead Generation** - Automated lead capture and qualification
- 🔐 **Secure Authentication** - JWT-based user management
- 📱 **Responsive Design** - Modern, mobile-first interface

## 🛠️ Tech Stack

**Backend (.NET 8 Clean Architecture):**
- Estatia.Api - Web API with comprehensive endpoints
- Estatia.Application - Business logic and DTOs
- Estatia.Domain - Core entities and models
- Estatia.Infrastructure - Data access and services

**Frontend (Next.js 15):**
- React 19 with TypeScript
- Tailwind CSS for styling
- Redux Toolkit for state management
- Axios for API integration

**Database & Services:**
- PostgreSQL with Entity Framework
- Redis for caching
- OpenAI API integration

## 🚀 Quick Start

### Prerequisites
- .NET 8 SDK
- Node.js 18+
- PostgreSQL

### Backend Setup
```bash
cd src/Estatia.Api
dotnet restore
dotnet run

### Frontend Setup
cd estatia-frontend
npm install
npm run dev
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Next.js 15    │    │   .NET 8 API     │    │  PostgreSQL     │
│   Frontend       │◄──►│   Backend        │◄──►│  Database       │
│                 │    │                  │    │                 │
│ • React 19      │    │ • Clean Arch     │    │ • Entity        │
│ • TypeScript    │    │ • CQRS Pattern   │    │   Framework     │
│ • Tailwind CSS  │    │ • JWT Auth       │    │ • Migrations    │
│ • Redux Toolkit │    │ • OpenAI API     │    │ • Relationships │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   Redis Cache   │
                    │   (Sessions)    │
                    └─────────────────┘
