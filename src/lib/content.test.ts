import { describe, expect, it } from "vitest";
import { contentStats, learningPackages, questionById, questions, relationGroups } from "./content";

describe("TPA synonym-antonym content", () => {
  it("contains the expected package and question totals", () => {
    expect(contentStats.synonymGroups).toBe(100);
    expect(contentStats.antonymGroups).toBe(100);
    expect(contentStats.totalQuestions).toBe(200);
    expect(contentStats.totalPackages).toBe(20);
    expect(learningPackages.every((item) => item.questionIds.length === 10)).toBe(true);
  });

  it("keeps every question answerable with one A-D answer", () => {
    for (const question of questions) {
      const options = Object.values(question.options);
      expect(options).toHaveLength(4);
      expect(new Set(options).size).toBe(4);
      expect(["A", "B", "C", "D"]).toContain(question.correctOption);
      expect(options).toContain(question.options[question.correctOption]);
      expect(question.explanation.length).toBeGreaterThan(40);
      expect(question.explanation.toLowerCase()).not.toContain("sense");
      expect(question.originNote).toContain("not copied");
    }
  });

  it("uses source evidence and sense boundaries for every relation group", () => {
    for (const group of relationGroups) {
      expect(group.sourceEvidence.length).toBeGreaterThanOrEqual(1);
      expect(group.sourceEvidence.every((source) => source.sourceName && source.urlOrCitation)).toBe(true);
      expect(group.senseBoundary.length).toBeGreaterThan(20);
      expect(group.senseBoundary.toLowerCase()).not.toContain("sense");
      expect(group.relatedTerms).toContain(group.answer);
      expect(new Set(group.relatedTerms).size).toBe(group.relatedTerms.length);
      expect(group.relatedTerms.length).toBeLessThanOrEqual(10);
      if (group.type === "synonym") {
        expect(group.relatedTerms.length).toBeGreaterThanOrEqual(5);
      }
    }
  });

  it("keeps correct answers unique inside each relation type", () => {
    for (const type of ["synonym", "antonym"] as const) {
      const answers = relationGroups.filter((group) => group.type === type).map((group) => group.answer);
      expect(new Set(answers).size).toBe(answers.length);
    }
  });

  it("keeps package references resolvable", () => {
    for (const item of learningPackages) {
      for (const questionId of item.questionIds) {
        expect(questionById.has(questionId)).toBe(true);
      }
    }
  });
});
