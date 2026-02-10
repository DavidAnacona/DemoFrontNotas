import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

const client = new ApolloClient({
  link: new HttpLink({
    uri: 'https://localhost:7108/graphql',
  }),
  cache: new InMemoryCache(),
});

export default client;