'use server';
/**
 * @fileOverview This file implements a Genkit flow for dynamically adjusting a user's
 * personalized heart rate baseline based on recent heart rate data. It also provides
 * "Always Be Improving" (ABI) feedback to the user.
 *
 * - dynamicHeartRateBaselineAdjustment - The main function to trigger the baseline adjustment and feedback.
 * - DynamicHeartRateBaselineAdjustmentInput - The input type for the dynamicHeartRateBaselineAdjustment function.
 * - DynamicHeartRateBaselineAdjustmentOutput - The return type for the dynamicHeartRateBaselineAdjustment function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

/**
 * @dev This tool simulates the 