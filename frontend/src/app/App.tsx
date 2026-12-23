import { useMutation } from "@tanstack/react-query";
import { useState, type SubmitEvent } from "react";
import {
  createTestMutation,
  removeTest as removeTestFetch,
  removeTestMutation,
  type CreateTest,
} from "../shared/api";
import { CreateTestSchema } from "../shared/api/schemas.gen";

function App() {
  const [id, setId] = useState("");

  const createTest = useMutation(createTestMutation());
  const removeTest = useMutation(removeTestMutation());

  const handleCreate = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = formData.get("text");

    const body: CreateTest = { text: text as string };

    createTest.mutate({ body });
  };

  const { minLength, maxLength } = CreateTestSchema.properties.text;

  return (
    <>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="enter text"
          name="text"
          required
          pattern={`.{${minLength},${maxLength}}`}
          title={`Введите от ${minLength} до ${maxLength} символов`}
        />
        <button type="submit" disabled={createTest.isPending}>
          Создать тест
        </button>
      </form>

      <input type="id" placeholder="enter id " value={id} onChange={(e) => setId(e.target.value)} />
      <button type="button" onClick={() => removeTest.mutate({ path: { id } })}>
        Удалить тест
      </button>
      <button type="button" onClick={() => removeTestFetch({ path: { id } })}>
        Удалить тест (fetch)
      </button>
    </>
  );
}

export default App;
