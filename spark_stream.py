from pyspark.sql import SparkSession
from pyspark.sql.functions import *
from pyspark.sql.types import *

# Create Spark session
spark = SparkSession.builder \
    .appName("ClickstreamAnalytics") \
    .getOrCreate()

spark.sparkContext.setLogLevel("ERROR")

# Read from Kafka
df = spark.readStream \
    .format("kafka") \
    .option("kafka.bootstrap.servers", "localhost:9092") \
    .option("subscribe", "clickstream") \
    .load()

# Convert value to string
df = df.selectExpr("CAST(value AS STRING)")

# Define schema
schema = StructType([
    StructField("user_id", IntegerType()),
    StructField("page", StringType()),
    StructField("timestamp", StringType())
])

# Parse JSON
df = df.select(from_json(col("value"), schema).alias("data")).select("data.*")

# ---- ANALYTICS ---- #

# Most visited pages
page_counts = df.groupBy("page").count()

# ---- OUTPUT ---- #

query = page_counts.writeStream \
    .outputMode("complete") \
    .format("console") \
    .start()

query.awaitTermination()
