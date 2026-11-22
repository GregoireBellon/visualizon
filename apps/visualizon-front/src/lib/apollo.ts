import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from "@apollo/client/core";
import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { ErrorLink } from "@apollo/client/link/error";
import { notFound } from "@tanstack/solid-router";
import { throwError } from "rxjs";

const notFoundLink = new ErrorLink(({ error }) => {
  if (
    CombinedGraphQLErrors.is(error) &&
    error.errors.some((error) => "status_code" in error && error.status_code === 404)
  ) {
    // Apollo requires name and message to preserve the router error.
    return throwError(() => ({ ...notFound(), name: "NotFoundError", message: error.message }));
  }
});

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([notFoundLink, new HttpLink({ uri: "https://mobilizon.fr/api" })]),
  cache: new InMemoryCache(),
  defaultOptions: { query: { fetchPolicy: "no-cache" } },
});
