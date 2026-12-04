type ApiScenario = "success" | "server-error" | "network-error";

export const submitApplication = async ( scenario: ApiScenario) => {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (scenario === "server-error") {
    throw new Error("Server error: 500");
  }

  if (scenario === "network-error") {
    throw new Error("Network error");
  }

  return {
    message: "Müraciət uğurla göndərildi!",
  };
};