import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { type CreateTestData, createTestMutation, removeTestMutation } from "../shared/api";

function App() {
  const [id, setId] = useState("");

  const createTest = useMutation(createTestMutation());
  const removeTest = useMutation(removeTestMutation());

  const handleCreate = () => {
    const body: CreateTestData["body"] = { text: "test" };
    createTest.mutate({ body }, { onSuccess: (data) => setId(data.id) });
  };

  return (
    <>
      <button type="button" disabled={createTest.isPending} onClick={handleCreate}>
        Создать тест
      </button>

      <button
        type="button"
        disabled={!id || removeTest.isPending}
        onClick={() => removeTest.mutate({ path: { id } })}
      >
        Удалить тест
      </button>

      {createTest.data && <p>Создан тест: {createTest.data.id}</p>}
      {createTest.error && <p>{createTest.error.message}</p>}
      {removeTest.error && <p>{removeTest.error.message}</p>}
    </>
  );
}

export default App;
