export interface CommitmentResponse {
  id: number;
  title: string;
  description: string;
  dateTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface CommitmentsApiResponse {
  commitments: CommitmentResponse[];
  total: number;
  totalPages: number;
  currentPage: number;
}
