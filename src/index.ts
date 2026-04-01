import { generateText } from "ai";
import { ollama } from "ollama-ai-provider-v2";
import dotenv from "dotenv";

dotenv.config();

const model = ollama("gemma3");

interface BhanteGunaratanaParameters {
  timestamp: number;
  temperature: number;
  weatherScalar: number;
  timeScalar: number;
  locationScalar: number;
  activityScalar: number;
  moodScalar: number;
  musicScalar: number;
  meditationScalar: number;
  mindfulnessScalar: number;
  breathScalar: number;
  bodyScalar: number;
}

/**
 * Generates the Bhante Gunaratana Parameters for the current moment instant.
 * @returns BhanteGunaratanaParameters The set of parameters required to understand and read the Bhante Gunaratana energy.
 */
const getBhanteGunaratanaParameters =
  async (): Promise<BhanteGunaratanaParameters> => {
    // TODO: Dynamically compute all these values using the current moment instant.
    const timestamp = Date.now();
    const temperature = 0.7;
    const weatherScalar = 5;
    const timeScalar = 8;
    const locationScalar = 1;
    const activityScalar = 1;
    const moodScalar = 1;
    const musicScalar = 1;
    const meditationScalar = 1;
    const mindfulnessScalar = 1;
    const breathScalar = 1;
    const bodyScalar = 1;

    return {
      timestamp,
      temperature,
      weatherScalar,
      timeScalar,
      locationScalar,
      activityScalar,
      moodScalar,
      musicScalar,
      meditationScalar,
      mindfulnessScalar,
      breathScalar,
      bodyScalar,
    };
  };

const main = async () => {
  const bhanteGunaratanaParameters = await getBhanteGunaratanaParameters();
  const sessionPrompt = `
    You are given a set of parameters to help us understand what Bhante Gunaratana is doing. 
    This will help all the students of Bhante Gunaratana across the globe adjust their meditation sessions.
    In turn, this will help them to understand and read the Bhante Gunaratana energy.
    Once they understand and read the Bhante Gunaratana energy, they will be able to meditate more effectively and efficiently.
    This will also help and enable them to plan activities properly without letting greed, hatred, delusion and lust program their consciousness. 

    Here are some parameters of Bhante Gunaratana:
    - timestamp: The timestamp of the current moment instant.
    - temperature: The temperature of the current moment instant.
    - weatherScalar: The scalar of the weather of the current moment instant.
    - timeScalar: The scalar of the time of the current moment instant.
    - locationScalar: The scalar of the location of the current moment instant.
    - activityScalar: The scalar of the activity of the current moment instant.
    - moodScalar: The scalar of the mood of the current moment instant.
    - musicScalar: The scalar of the music of the current moment instant.
    - meditationScalar: The scalar of the meditation of the current moment instant.

    Respond with the detailed 'state' of Bhante Gunaratana's 'system' right now.

    Respond in plain text in 1 paragraph. 

    Include points like: 
    - "Bhante Gunaratana might be about to sleep.".
    - "Bhante Gunaratana might be about to wake up.".
    - "Bhante Gunaratana might be about to eat.".
    - "Bhante Gunaratana might be about to drink.".
    - "Bhante Gunaratana might be about to shower.".
    - "Bhante Gunaratana might be about to go to the bathroom.".
    - "Bhante Gunaratana might be about to go to the toilet.".
    - "Bhante Gunaratana might be about to go to the shower.".
    - "Bhante Gunaratana might be about to go to the toilet.".

    Respond only in plain text and NOT markdown.

    Bhante Gunaratana Parameters: ${JSON.stringify(bhanteGunaratanaParameters)}
    `;
  console.log(
    "Understanding and reading Bhante Gunaratana's System RIGHT NOW...",
  );
  const stateResult = await generateText({
    model,
    prompt: sessionPrompt,
  });

  console.log(stateResult.text);
  console.log("--------------------------------");
};

if (require.main === module) {
  main();
}
