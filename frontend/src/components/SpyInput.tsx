import { Button, Field, Input, Stack } from "@chakra-ui/react";
import { useState } from "react";

export const SpyInput = () => {
  const [url, setUrl] = useState("");
  const [isError, setIsError] = useState(false);
  console.log(url);

  const handleOnSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUrl = url.trim();
    setIsError(!trimmedUrl);

    if (trimmedUrl) {
      console.log("Submitting url:", trimmedUrl);
    }
  };

  return (
    <form onSubmit={handleOnSubmit}>
      <Stack gap="4" align="flex-start" maxW="sm">
        <Field.Root invalid={isError}>
          <Field.Label>
            URL <Field.RequiredIndicator />
          </Field.Label>
          <Input
            placeholder="Enter the url"
            onChange={(event) => setUrl(event.target.value)}
          />
          <Field.ErrorText>This field is required</Field.ErrorText>
        </Field.Root>
        <Stack>
          <Button type="submit">Submit</Button>
        </Stack>
      </Stack>
    </form>
  );
};
