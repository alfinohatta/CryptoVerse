
"use server";

import {
  crossBorderTransferSimulator,
  type CrossBorderTransferSimulatorInput,
} from "@/ai/flows/cross-border-transfer-simulator";
import { generateTokenSummary } from "@/ai/flows/generate-token-summary";

export async function handleSimulateTransfer(
  data: CrossBorderTransferSimulatorInput
) {
  try {
    const result = await crossBorderTransferSimulator(data);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to simulate transfer." };
  }
}

export async function handleGenerateSummary(tokenName: string) {
  try {
    const result = await generateTokenSummary({ tokenName });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate summary." };
  }
}
