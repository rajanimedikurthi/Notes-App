import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
  region: "us-east-1", // change if needed
});

const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = "NotesApp";

const migrate = async () => {
  try {
    let lastEvaluatedKey = undefined;
    let updatedCount = 0;

    do {
      const result = await docClient.send(
        new ScanCommand({
          TableName: TABLE_NAME,
          ExclusiveStartKey: lastEvaluatedKey,
        })
      );

      for (const item of result.Items) {
        if (!item.createdAt) {
          console.log(`Updating note: ${item.noteId}`);

          await docClient.send(
            new UpdateCommand({
              TableName: TABLE_NAME,
              Key: {
                userId: item.userId,
                noteId: item.noteId,
              },
              UpdateExpression: "SET createdAt = :date",
              ExpressionAttributeValues: {
                ":date": new Date().toISOString(),
              },
            })
          );

          updatedCount++;
        }
      }

      lastEvaluatedKey = result.LastEvaluatedKey;
    } while (lastEvaluatedKey);

    console.log(`✅ Migration complete. Updated ${updatedCount} notes.`);
  } catch (error) {
    console.error("❌ Migration failed:", error);
  }
};

migrate();
