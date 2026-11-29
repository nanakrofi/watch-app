import { getSpyItemPreview } from "@/services/spyService";
import { Button, Field, Input, Stack } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

export const SpyInput = () => {
  const [url, setUrl] = useState("");
  const [isError, setIsError] = useState(false);

  const { mutate, data, error, isPending } = useMutation({
    mutationFn: getSpyItemPreview,
  });

  console.log(data);
  console.log(error);
  console.log(isPending);

  const handleOnSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUrl = url.trim();
    setIsError(!trimmedUrl);

    if (trimmedUrl) {
      mutate(trimmedUrl);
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
