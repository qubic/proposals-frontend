import { createApi } from '@reduxjs/toolkit/query/react'
import { qliBaseQuery } from './qli.base-query'
import type {
  GetEndedProposalsResponse,
  GetEpochHistoryResponse,
  GetUserResponse,
  Peer,
  Proposal
} from './qli.types'
import normalizeProposal from './qli.utils'

export const qliApi = createApi({
  reducerPath: 'qliApi',
  baseQuery: qliBaseQuery,
  endpoints: (build) => ({
    getUser: build.query<GetUserResponse, void>({
      query: () => '/Auth/GetUser'
    }),
    getActiveProposals: build.query<Proposal[], void>({
      query: () => '/Voting/Proposal',
      transformResponse: (response: Proposal[]) => response.map(normalizeProposal)
    }),
    getEndedProposals: build.query<GetEndedProposalsResponse, void>({
      query: () => '/Voting/History',
      transformResponse: (response: GetEndedProposalsResponse) => ({
        ...response,
        result: response.result.map(normalizeProposal)
      })
    }),
    getEpochHistory: build.query<GetEpochHistoryResponse, number>({
      query: (epoch: number) => `/Voting/EpochHistory/${epoch}`,
      transformResponse: (response: GetEpochHistoryResponse) => ({
        ...response,
        result: response.result.map(normalizeProposal)
      })
    }),
    getPeers: build.query<Peer[], void>({
      query: () => '/Public/Peers'
    })
  })
})

export const {
  useGetActiveProposalsQuery,
  useGetEndedProposalsQuery,
  useGetEpochHistoryQuery,
  useGetPeersQuery
} = qliApi
