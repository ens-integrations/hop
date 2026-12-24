import { ChainSlug, NetworkSlug } from '@hop-protocol/sdk'
import { createPublicClient, fallback, http, isAddress } from 'viem'
import { getRpcUrls } from './getRpcUrl.js'
import { mainnet, sepolia } from 'viem/chains'
import { normalize } from 'viem/ens'
import { reactAppNetwork } from '#config/index.js'

const client = createPublicClient({
  chain: reactAppNetwork === NetworkSlug.Sepolia ? sepolia : mainnet,
  transport: fallback(getRpcUrls(ChainSlug.Ethereum).map(url => http(url)))
})

export async function getEnsName(address: string) {
  try {
    const ens = await client.getEnsName({ address: address as `0x${string}` })
    return ens
  } catch (error) {
    // noop
  }

  return address
}

export async function getEnsAvatar(ensNameOrAddress: string) {
  try {
    const ensName = isAddress(ensNameOrAddress, { strict: false })
      ? await client.getEnsName({ address: ensNameOrAddress })
      : ensNameOrAddress
    if (!ensName) {
      return
    }
    const ensAvatar = await client.getEnsAvatar({ name: normalize(ensName) })
    if (ensAvatar != null) {
      return ensAvatar
    }
  } catch (error) {
    // noop
  }
}

export async function getEnsAddress(ensName: string) {
  try {
    const address = await client.getEnsAddress({ name: normalize(ensName) })
    return address
  } catch (error) {
    // noop
  }
}
