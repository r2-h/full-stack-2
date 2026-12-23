import { useMutation } from "@tanstack/react-query";
import { useState, type SubmitEvent } from "react";
import { createTestMutation, removeTestMutation, type CreateTestData } from "../shared/api";

function App() {
  const [id, setId] = useState("");

  const createTest = useMutation(createTestMutation());
  const removeTest = useMutation(removeTestMutation());

  const handleCreate = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = formData.get("text");

    const body: CreateTestData["body"] = { text: typeof text === "string" ? text : "" };

    createTest.mutate({ body });
  };

  return (
    <>
      <form onSubmit={handleCreate}>
        <input type="text" placeholder="enter text" name="text" />
        <button type="submit" disabled={createTest.isPending}>
          Создать тест
        </button>
      </form>

      <input type="id" placeholder="enter id " value={id} onChange={(e) => setId(e.target.value)} />
      <button type="button" onClick={() => removeTest.mutate({ path: { id } })}>
        Удалить тест
      </button>
    </>
  );
}

export default App;
