
# Kisan Voice Saathi 🌱

### AI-Powered Voice-First Farming Assistant for Indian Farmers

## About the Project

Kisan Voice Saathi is a voice-first agricultural assistance
prototype designed to help Indian farmers access farming
information through their preferred language.

Farmers can type or speak questions and receive
easy-to-understand farming guidance.

## Problem

Many farmers face difficulties accessing agricultural
information because of language barriers, limited digital
skills and lack of nearby expert guidance.

## Proposed Solution

Kisan Voice Saathi provides a simple voice-based interface
for agricultural questions and answers.

## Features

- Tamil, Hindi, Telugu and English language selection
- Voice input using browser speech recognition
- Text-based question input
- Farming guidance for crop issues
- Speech output using browser text-to-speech
- Crop assistance categories
- Recent question history
- Mobile-friendly interface

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Web Speech API
- Docker
- Nginx

## Current Prototype Status

The current version uses a rule-based demonstration
knowledge system for farming answers.

It is not yet connected to a live AI model or weather API.

Voice recognition and speech output depend on
browser support and permissions.

## Project Structure

kisan-voice-saathi/
├── index.html
├── style.css
├── script.js
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md

## Run Locally

Open index.html in a supported browser.

## Run Using Docker

Install Docker Desktop, then run:

docker compose up --build

Open:

http://localhost:3000

## Future Improvements

- Real AI farming assistant integration
- Live weather information
- Crop image analysis
- Better regional language support
- Improved farming knowledge resources

## Purpose

Technology for smarter and more accessible farming.

Built for the Build for Bharat competition.
