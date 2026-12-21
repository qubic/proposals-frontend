import type { Proposal, ProposalOption } from './qli.types'

/**
 * Option labels are not stored on chain: QLI makes them up. It always calls option 0 "No" and
 * option 1 "Yes", which is only true for a 2-option proposal. With more options, option 1 is just
 * one of several outcomes described in the proposal's document, so "Yes" there is misleading.
 * It also fills unnamed options with a placeholder ("Option 2"), which repeats the option header.
 */
const normalizeOptionLabel = (option: ProposalOption, numberOfOptions: number): string => {
  if (option.label === `Option ${option.index}`) return ''
  if (numberOfOptions > 2 && option.index === 1 && option.label === 'Yes') return ''
  return option.label
}

const normalizeProposal = (proposal: Proposal): Proposal => {
  const numberOfOptions = proposal.numberOfOptions ?? proposal.options.length
  return {
    ...proposal,
    options: proposal.options.map((option) => ({
      ...option,
      label: normalizeOptionLabel(option, numberOfOptions)
    }))
  }
}

export default normalizeProposal
