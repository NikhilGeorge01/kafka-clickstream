const express = require("express");
const cors = require("cors");
const kafka = require("kafka-node");

const app = express();
app.use(cors());
app.use(express.json());

let clicks = [];
let users = new Set();

// ---- KAFKA SETUP ---- //
const client = new kafka.KafkaClient({ kafkaHost: "localhost:9092" });

// ✅ ADD THIS (Producer - only once, not inside API)
const Producer = kafka.Producer;
const producer = new Producer(client);

producer.on("ready", () => {
  console.log("Kafka Producer ready");
});

producer.on("error", (err) => {
  console.error("Producer error:", err);
});


// ---- CONSUMER (UNCHANGED) ---- //
const consumer = new kafka.Consumer(
  client,
  [{ topic: "clickstream", partition: 0 }],
  { autoCommit: true }
);

consumer.on("message", (message) => {
  const data = JSON.parse(message.value);

  clicks.push(data);
  users.add(data.user_id);

  console.log("Received:", data);
});

consumer.on("error", (err) => {
  console.error("Kafka error:", err);
});


// ---- NEW API (React → Kafka) ---- //
app.post("/api/click", (req, res) => {
  const data = req.body;

  producer.send(
    [
      {
        topic: "clickstream",
        messages: JSON.stringify(data),
      },
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Error sending to Kafka");
      }
      res.send({ status: "sent to kafka" });
    }
  );
});


// ---- EXISTING APIs ---- //
app.get("/api/clicks", (req, res) => {
  res.json(clicks.slice(-10));
});

app.get("/api/stats", (req, res) => {
  res.json({
    totalClicks: clicks.length,
    activeUsers: users.size
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));