import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type SubmitEvent } from "react";
import {
  createTestMutation,
  getAllOptions,
  getAllQueryKey,
  removeTestMutation,
  updateTestMutation,
  type CreateTest,
  type TestResponse,
} from "../shared/api";
import { CreateTestSchema } from "../shared/api/schemas.gen";

function App() {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const { data, isPending, error } = useQuery(getAllOptions());

  const queryClient = useQueryClient();
  const invalidateTests = () => queryClient.invalidateQueries({ queryKey: getAllQueryKey() });
  const createTest = useMutation({ ...createTestMutation(), onSuccess: invalidateTests });
  const removeTest = useMutation({ ...removeTestMutation(), onSuccess: invalidateTests });
  const updateTest = useMutation({
    ...updateTestMutation(),
    onSuccess: () => {
      invalidateTests();

      setEditingId(null);
      setEditText("");
    },
  });

  const handleCreate = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = formData.get("text");
    const body: CreateTest = { text: text as string };
    createTest.mutate({ body });
  };

  const startEditing = (test: TestResponse) => {
    setEditingId(test.id);
    setEditText(test.text);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText("");
  };

  const handleUpdate = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingId) return;
    updateTest.mutate({ path: { id: editingId }, body: { text: editText } });
  };

  const { minLength, maxLength } = CreateTestSchema.properties.text;

  if (error)
    return (
      <div>
        Error: {error.message}. Status: {error.statusCode}{" "}
      </div>
    );

  return (
    <>
      <form onSubmit={handleCreate}>
        <input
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
      {isPending && <span>Loading...</span>}
      {data && (
        <ul>
          {data.map((test) => (
            <li key={test.id} className="flex gap-4">
              {editingId === test.id ? (
                <form onSubmit={handleUpdate} className="flex gap-4">
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    required
                    pattern={`.{${minLength},${maxLength}}`}
                    title={`Введите от ${minLength} до ${maxLength} символов`}
                    autoFocus
                  />
                  <button type="submit" disabled={updateTest.isPending}>
                    Сохранить
                  </button>
                  <button type="button" onClick={cancelEditing}>
                    Отмена
                  </button>
                </form>
              ) : (
                <>
                  <span>{test.text}</span>
                  <button type="button" onClick={() => startEditing(test)}>
                    Редактировать
                  </button>
                </>
              )}
              <button type="button" onClick={() => removeTest.mutate({ path: { id: test.id } })}>
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default App;
