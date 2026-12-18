export const universityInformation = [
  { topic: "attendance", information: "Students must maintain a minimum attendance of 75%." },
  { topic: "examination", information: "End-term examinations begin on December 15." },
  { topic: "fees", information: "The semester fee payment deadline is December 5." },
  { topic: "library", information: "The library is open from 8 AM to 10 PM." },
  { topic: "assignments", information: "Late submissions carry a penalty of 10% per day." },
  { topic: "scholarship", information: "Students with a CGPA above 9 are eligible to apply for a merit scholarship." },
];

export function lookupUniversityInformation(topic) {
  const normalized = String(topic || "").trim().toLowerCase();
  if (!normalized) {
    return { found: false, message: "No topic provided." };
  }

  const exactMatch = universityInformation.find(
    (entry) => entry.topic.toLowerCase() === normalized
  );
  if (exactMatch) {
    return { found: true, topic: exactMatch.topic, information: exactMatch.information };
  }

  const partialMatch = universityInformation.find(
    (entry) =>
      entry.topic.toLowerCase().includes(normalized) ||
      normalized.includes(entry.topic.toLowerCase())
  );
  if (partialMatch) {
    return { found: true, topic: partialMatch.topic, information: partialMatch.information };
  }

  return {
    found: false,
    topic: normalized,
    message: `No university policy found for topic "${normalized}".`,
  };
}
