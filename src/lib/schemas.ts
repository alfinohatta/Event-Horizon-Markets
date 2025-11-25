import { z } from "zod";

export const analysisSchema = z.object({
  eventDescription: z.string().min(20, { message: "Please provide a more detailed event description (min. 20 characters)." }),
  historicalData: z.string().min(20, { message: "Please provide more historical data (min. 20 characters)." }),
  currentTrends: z.string().min(20, { message: "Please describe current trends in more detail (min. 20 characters)." }),
  expertOpinions: z.string().min(20, { message: "Please include more expert opinions (min. 20 characters)." }),
});

export const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});
