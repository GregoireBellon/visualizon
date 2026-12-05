import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client/core";
import { CombinedGraphQLErrors } from "@apollo/client/errors";

export const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: "https://mobilizon.fr/api" }),
  cache: new InMemoryCache(),
  defaultOptions: { query: { fetchPolicy: "no-cache" } },
});

export function ignoreMobilizonNotFound(error: unknown) {
  if (
    !CombinedGraphQLErrors.is(error) ||
    !error.errors.some((entry) => "status_code" in entry && entry.status_code === 404)
  ) {
    throw error;
  }
}
