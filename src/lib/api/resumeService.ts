import { api, uploadFile } from "./client";

export interface Resume {
  _id: string;
  userId: string;
  resumeUrl: string;
  atsScore: number | null;
  detectedSkills: string[];
  missingKeywords: string[];
  recommendations: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ResumeResponse {
  success: boolean;
  message: string;
  data: { resume: Resume };
}

export const resumeService = {
  upload: (file: File) => {
    const form = new FormData();
    form.append("resume", file);
    return uploadFile<ResumeResponse>("/resume/upload", form);
  },

  getMyResume: (userId: string) =>
    api.get<ResumeResponse>(`/resume/${userId}`),

  delete: () =>
    api.delete<{ success: boolean; message: string }>("/resume/delete"),
};
