# Real-Time Web Clickstream Analytics System

## Project Overview

This project implements a **Real-Time Web Clickstream Analytics System** that captures, processes, and visualizes user interactions on a web application in real time.

The system uses:

* **React.js** for frontend interaction
* **Node.js** for backend APIs and Kafka integration
* **Apache Kafka** for real-time event streaming
* **Apache Spark Structured Streaming** for stream processing and analytics

The system demonstrates an event-driven architecture capable of handling continuous user interaction streams efficiently.

---

# Execution Steps for Web Clickstream Analysis

## Requirements

The following files are required:

* `App.js`
* `App.css`
* `server.js`
* `spark_stream.py`

---

# 1. Start Kafka and Zookeeper

Navigate to your Kafka directory:

```bash
cd ~/kafka_2.13-3.7.0
```

## Terminal 1: Start Zookeeper

```bash
bin/zookeeper-server-start.sh config/zookeeper.properties
```

## Terminal 2: Start Kafka Server

```bash
bin/kafka-server-start.sh config/server.properties
```

---

# 2. Create Kafka Topic

Open a new terminal:

```bash
cd ~/kafka_2.13-3.7.0
```

## Create Topic

```bash
bin/kafka-topics.sh --create \
--topic clickstream \
--bootstrap-server localhost:9092 \
--partitions 1 \
--replication-factor 1
```

## Verify Topic Creation

```bash
bin/kafka-topics.sh --list --bootstrap-server localhost:9092
```

Ensure `clickstream` appears in the list.

---

# 3. Backend Setup (Node.js)

## Create Backend Directory

```bash
mkdir backend
cd backend
```

## Initialize Node Project

```bash
npm init -y
```

## Install Dependencies

```bash
npm install express cors kafka-node
```

---

## Add Backend Code

Create the backend file:

```bash
nano server.js
```

Paste your `server.js` code and save the file.

---

## Run Backend

```bash
node server.js
```

### Expected Output

```bash
Server running on port 5000
Kafka Producer ready
```

---

# 4. Frontend Setup (React)

Open a new terminal:

```bash
npx create-react-app frontend
cd frontend
```

---

## Replace Files

### App.js

```bash
nano src/App.js
```

Paste your `App.js` code.

---

### App.css

```bash
nano src/App.css
```

Paste your `App.css` code.

---

## Run Frontend

```bash
npm start
```

Open the browser:

```text
http://localhost:3000
```

---

# 5. Spark Streaming Setup

## Create or Edit Spark File

```bash
nano spark_stream.py
```

Paste your Spark Streaming code and save the file.

---

## Run Spark Streaming

```bash
spark-submit \
--packages org.apache.spark:spark-sql-kafka-0-10_2.12:3.5.1 \
spark_stream.py
```

---

# 6. Execution Order

Ensure all components are running in the following order:

1. Zookeeper
2. Kafka Server
3. Backend (Node.js)
4. Frontend (React)
5. Spark Streaming

---

# 7. Testing the System

1. Open the frontend in the browser.

2. Click page buttons such as:

   * Home
   * Product
   * About
   * Contact

3. Observe:

   * Backend terminal receives events
   * Spark terminal displays analytics
   * Frontend dashboard updates click statistics

---

# 8. Common Issues and Fixes

## Kafka Not Running

Check active Java processes:

```bash
jps
```

Ensure both:

* Kafka
* Zookeeper

are running.

---

## Port Already in Use

Check process using port 5000:

```bash
lsof -i :5000
```

Kill the process:

```bash
kill -9 <PID>
```

---

## Spark Errors

Verify Java version:

```bash
java -version
```

Java 11 is recommended.

---

# 9. System Workflow Summary

This project establishes a complete real-time analytics pipeline:

* React captures user interactions
* Node.js sends and consumes Kafka messages
* Kafka streams clickstream events
* Spark processes data in real time
* Analytics results are displayed on the frontend dashboard

---

# Technologies Used

* React.js
* Node.js
* Express.js
* Apache Kafka
* Apache Spark Structured Streaming
* JavaScript
* Python

---

# Features

* Real-time clickstream event tracking
* Kafka-based event streaming
* Spark Structured Streaming analytics
* Live dashboard updates
* Page-wise click analysis
* Active user monitoring
* Event-driven architecture

---
