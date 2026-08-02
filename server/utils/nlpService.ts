import axios from "axios";

export const analyzeIssue = async (description: string) => {
  console.log("========== NLP SERVICE ==========");
  console.log("Complaint:", description);

  try {
    const { data } = await axios.post(
      "http://127.0.0.1:8001/api/v1/analyze",
      {
        complaint: description,
      }
    );

    console.log("NLP Response:", data);

    return {
      category: data.predicted_category,
      category_confidence: data.confidence,

      priority:
        data.priority?.charAt(0).toUpperCase() +
        data.priority?.slice(1).toLowerCase(),

      priority_score: data.priority_score,

      location: data.location,

      keywords: data.keywords,
    };
  } catch (error: any) {
    console.error("NLP API Error");

    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }

    return {
      category: "Others",
      category_confidence: 0,
      priority: "Low",
      priority_score: 0,
      location: null,
      keywords: [],
    };
  }
};