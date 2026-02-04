import { createServerFn } from "@tanstack/react-start";

const API = 'https://fantasy.premierleague.com/api';

export const getBootstrapData = createServerFn({ method: 'GET' }).handler(
  async () => {
    const response = await fetch(`${API}/bootstrap-static/`);
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`${response.status} ${detail}`);
    }
    return response.json();
  },
);

export const getEntry = createServerFn({ method: 'GET' })
.inputValidator((data: { teamId: number }) => data)
.handler(async ({ data }) => {
  const response = await fetch(`${API}/entry/${data.teamId}/`);
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`${response.status} ${detail}`);
  }
  return response.json();
});
export const getPicks = createServerFn({ method: 'GET' })
  .inputValidator((data: { teamId: number }) => data)
  .handler(async ({ data }) => {
    const response = await fetch(`${API}/entry/${data.teamId}/event/`)
    if (!response.ok) {
      const detail = await response.text()
      throw new Error(`${response.status} ${detail}`)
    }
    return response.json()
  },
)

