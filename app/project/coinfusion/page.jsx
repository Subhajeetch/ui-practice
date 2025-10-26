import Link from "next/link"

import { Space_Grotesk } from 'next/font/google'

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700']
})

const stacks = [
    "Wallets",
    "Docs",
    "Get GXT",
    "Apps",
    "Learning resources",
    "Eco System",
    "Event",
    "Blog",
    "Resources",
    "Videos Learning",
    "Etherum Learning",
    "Smart contract",
    "NFTs"
]

export default function CoinFusin() {
    return (
        <main className={`${spaceGrotesk.className} bg-white min-h-screen`}>
            <div className="bg-[#000000] min-h-[90vh] w-full pt-[40px] flex flex-col ">
                <header className="container mx-auto h-[70px] relative flex items-center">
                    <div className="">
                        <p className="font-[500] text-[30px] text-[#5846FB]">
                            CoinFusion
                        </p>
                    </div>
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ffffff] text-[#000000] w-fit h-full flex gap-8 items-center justify-center px-20 rounded-full ">
                        <Link href="#" className="hover:font-semibold hover:underline hover:text-[#5846FB]">Learn</Link>
                        <Link href="#" className="hover:font-semibold hover:underline hover:text-[#5846FB]">Build</Link>
                        <Link href="#" className="hover:font-semibold hover:underline hover:text-[#5846FB]">Explore</Link>
                        <Link href="#" className="hover:font-semibold hover:underline hover:text-[#5846FB]">Join</Link>
                        <Link href="#" className="hover:font-semibold hover:underline hover:text-[#5846FB]">Help</Link>
                    </div>
                </header>

                <section className="flex-1 mt-26 w-full flex flex-col items-center justify-center text-center">

                    <h1 className="text-[120px] tracking-[-2px] font-[500] leading-[116px] max-w-[984px]">
                        Unleash Bitcoin full potential
                    </h1>

                    <p className="mt-10 text-[20px] max-w-[410px] leading-[36px]">
                        Stacks enables DeFi, NFTs, apps, and smart contracts for bitcoin
                    </p>

                    <button className="mt-10 bg-[#5846FB] px-[43px] py-[16px] rounded-full font-semibold cursor-pointer">
                        See whats built on stock
                    </button>

                </section>




            </div>
            <div className="bg-[#000000] rounded-b-[60px] pb-[50px]">
                <section className="container mx-auto flex flex-col gap-6 ">
                    <h3 className="text-[22px]">Latest Ecosystem news</h3>

                    <div className="flex gap-6">
                        <div className="flex gap-6 flex-1 items-center p-7 bg-[#1F2123] rounded-full">
                            <img src="/project-images/coin-fusion/1111.png" alt="Alex" className="h-12 w-12" />
                            <p>
                                Alex rasises $8.6M to
                                bring Defi to the..
                            </p>
                        </div>
                        <div className="flex gap-6 flex-1 items-center p-7 bg-[#1F2123] rounded-full">
                            <img src="/project-images/coin-fusion/2222.png" alt="Alex" className="h-12 w-14" />
                            <p>
                                Nyc get own
                                cryptocurrancy after
                            </p>
                        </div>
                        <div className="flex gap-6 flex-1 items-center p-7 bg-[#1F2123] rounded-full">
                            <img src="/project-images/coin-fusion/3333.png" alt="Alex" className="h-12 w-12" />
                            <p>
                                Alex rasises $8.6M to
                                bring Defi to the..
                            </p>
                        </div>
                        <div className="flex gap-6 flex-1 items-center p-7 bg-[#1F2123] rounded-full">
                            <img src="/project-images/coin-fusion/4444.png" alt="Alex" className="h-12 w-12" />
                            <p>
                                Alex rasises $8.6M to
                                bring Defi to the..
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            <div className="container mx-auto">
                <section className="py-38 flex">
                    <div className="flex flex-col w-1/2 gap-6 text-black">
                        <h2 className="text-[70px] leading-[80px] font-[500] max-w-[500px] tracking-[-2px]">
                            Stacking, a new way to earn bitcoin
                        </h2>
                        <p className="max-w-[500px]">
                            Hold and temporarily lock STX, stacks native currency, and support the networks security and consensus. As a rewards, you`ll earn BTC.
                        </p>
                        <button className="bg-[#5846FB] w-fit px-6 py-2 rounded-full text-white cursor-pointer">
                            Start Stacking
                        </button>
                    </div>
                    <div className="flex flex-col gap-4 text-black">
                        <div className="flex gap-4">
                            <div className="bg-[#F0F0F0] flex items-center justify-center h-30 text-[48px] font-[500] px-14 rounded-full">
                                9.5%
                            </div>
                            <div>
                                <img src="/project-images/coin-fusion/5555.png" alt="Bitcoin" className="h-30 w-30" />
                            </div>
                        </div>
                        <div className="bg-[#5846FB] flex items-center gap-16 px-18 py-3 text-white rounded-full">
                            <p className="text-[64px]">
                                $864,896,126
                            </p>
                            <p>
                                Total value locked
                            </p>
                        </div>
                        <div className="flex justify-end gap-4">
                            <div>
                                <img src="/project-images/coin-fusion/6666.png" alt="Currency" className="h-30 w-30" />
                            </div>
                            <div className="bg-[#F0F0F0] flex items-center justify-center h-30 w-[310px] font-[500] text-[24px] px-14 rounded-full">
                                Data courtesy of stacking club
                            </div>
                        </div>
                    </div>
                </section>
            </div>


            <section className="text-black container mx-auto flex flex-col gap-8 items-center pb-50">
                <div className="max-w-[800px] text-center leading-[80px]">
                    <h2 className="text-[70px] font-bold tracking-[-2px]">
                        Stacks unleashed Bitcoin
                    </h2>
                </div>
                <div className="flex gap-8 w-full">
                    <div className="bg-[#F0F0F0] h-[630px] flex-1 rounded-[36px] flex flex-col justify-end gap-4 p-9 relative">
                        <div className="max-w-[260px]">
                            <h3 className="text-[54px] leading-[60px]">
                                Proof of transfer
                            </h3>
                        </div>
                        <div className="max-w-[260px]">
                            <p>
                                The consensus mechanism that connects stacks and bitcoin.
                            </p>
                        </div>
                        <div>
                            <Link className="text-[#5846FB] text-sm hover:underline font-semibold" href="#">Learn more</Link>
                        </div>
                        <div className="bg-[#5846FB] absolute top-10 left-10 h-20 w-20 flex items-center justify-center rounded-full">
                            <img src="/project-images/coin-fusion/7777.png" alt="tranfer" className="w-12" />
                        </div>
                    </div>

                    <div className="bg-[#F0F0F0] h-[630px] flex-1 rounded-[36px] flex flex-col justify-end gap-4 p-9 relative">
                        <div className="max-w-[300px]">
                            <h3 className="text-[54px] leading-[60px]">
                                Bitcoin to NFTs
                            </h3>
                        </div>
                        <div className="max-w-[320px]">
                            <p>
                                NFTs is secured by bitcoin by exploding on the network
                            </p>
                        </div>
                        <div>
                            <Link className="text-[#5846FB] text-sm hover:underline font-semibold" href="#">Learn more</Link>
                        </div>
                        <div className="bg-[#5846FB] absolute top-10 left-10 h-20 w-20 flex items-center justify-center rounded-full">
                            <img src="/project-images/coin-fusion/8888.png" alt="fast" className="h-10" />
                        </div>
                    </div>

                    <div className="bg-[#F0F0F0] h-[630px] flex-1 rounded-[36px] flex flex-col justify-end gap-4 p-9 relative">
                        <div className="max-w-[300px]">
                            <h3 className="text-[54px] leading-[60px]">
                                Bitcoin to DeFi
                            </h3>
                        </div>
                        <div className="max-w-[300px]">
                            <p>
                                Stacks bring DeFi to bitcoin, unlocking over $2 trillion in capital.
                            </p>
                        </div>
                        <div>
                            <Link className="text-[#5846FB] text-sm hover:underline font-semibold" href="#">Learn more</Link>
                        </div>
                        <div className="bg-[#5846FB] absolute top-10 left-10 h-20 w-20 flex items-center justify-center rounded-full">
                            <img src="/project-images/coin-fusion/9999.png" alt="bitcoin" className="h-11" />
                        </div>
                    </div>

                </div>
                <Link className="underline font-semibold hover:text-hover:underline hover:text-[#5846FB]" href="#">See all features</Link>
            </section>

            <section className="w-full bg-black rounded-[60px] py-20 flex flex-col gap-20">

                <div className="container mx-auto flex justify-between gap-10">
                    <div className="flex flex-col gap-6">
                        <p className="text-[#5846FB] text-[24px]">
                            Stacks for devoloper
                        </p>

                        <h2 className="text-[70px] leading-[80px] font-[500] max-w-[500px] tracking-[-2px]">
                            Build powerful apps, secured by bitcoin
                        </h2>

                        <p className="max-w-[500px]">
                            Stacks connects to Bitcoin, enabiling you to build apps, smart contracts, and digital assets that are integerated with Bitcoin`s security, capital , and networks.
                        </p>

                        <button className="w-fit bg-[#5846FB] px-6 py-2 rounded-full text-white cursor-pointer">
                            Start Stacking
                        </button>
                    </div>

                    <div className="flex gap-8">

                        <div className="flex flex-col justify-end">
                            <img src="/project-images/coin-fusion/secure-bit.png" alt="Secure Bitcoin" className="max-h-[360px]" />
                        </div>
                        <div>
                            <img src="/project-images/coin-fusion/group.png" alt="Manage Apps" className="max-h-[500px]" />
                        </div>

                    </div>
                </div>

                <div className="container mx-auto flex flex-col gap-12">
                    <h2 className="text-[70px] leading-[80px] font-[500] max-w-[450px] tracking-[-2px]">
                        See what being built
                    </h2>

                    <div className="flex gap-6">
                        <div className="flex gap-8 items-center p-7 bg-[#1F2123] rounded-full flex-1">
                            <img src="/project-images/coin-fusion/0001.png" alt="Alex" className="w-12" />
                            <p className="text-[20px]">
                                Stacks web <br /> wallet
                            </p>
                        </div>
                        <div className="flex gap-8 items-center p-7 bg-[#1F2123] rounded-full flex-1">
                            <img src="/project-images/coin-fusion/0002.png" alt="Alex" className="h-14" />
                            <p className="text-[20px]">
                                DeFi plateform <br /> alex
                            </p>
                        </div>
                        <div className="flex gap-8 items-center p-7 bg-[#1F2123] rounded-full flex-1">
                            <img src="/project-images/coin-fusion/0003.png" alt="Alex" className="w-12" />
                            <p className="text-[20px]">
                                Xverse app <br /> Jolocam
                            </p>
                        </div>
                        <div className="flex gap-8 items-center p-7 bg-[#1F2123] rounded-full flex-1">
                            <img src="/project-images/coin-fusion/0004.png" alt="Alex" className="w-12" />
                            <p className="text-[20px]">
                                Xverse meta <br /> wallet
                            </p>
                        </div>
                    </div>
                </div>

            </section>

            <section className="container mx-auto flex justify-between items-center gap-20 py-28">
                <div className="flex flex-col gap-8 max-w-[700px]">
                    <p className="text-black text-[30px]">
                        Stacks mission to create a better, user-owned decenterlized internet .To do it we`re unleashing Bitcoin, the most battle - tested and valueable blockchain in the world.
                    </p>
                    <div className="flex gap-6 items-center">
                        <button className="w-fit bg-[#5846FB] px-6 py-2 rounded-full text-white cursor-pointer">Learn about series</button>
                        <Link className="underline text-[#BBBBBB] hover:text-[#5846FB] font-semibold text-[14px]" href="#">Why stack in built</Link>
                    </div>
                </div>

                <div className="flex gap-8">
                    <div className="flex flex-col justify-end">
                        <img src="/project-images/coin-fusion/0005.png" alt=""
                            className="max-h-[330px]" />
                    </div>
                    <div>
                        <img src="/project-images/coin-fusion/0006.png" alt="" className="max-h-[420px]" />
                    </div>

                </div>
            </section>

            <section className="w-full bg-black rounded-t-[60px] py-6 pt-34 flex flex-col gap-20">
                <div className="container mx-auto flex flex-col gap-16">
                    <h2 className="text-[120px] tracking-[-4px] font-[500] leading-[116px]">Explore Stacks</h2>
                    <div className="flex flex-wrap gap-8">
                        {stacks.map((s, i) => (
                            <Link key={i} href="#" className="border border-white rounded-full px-7 py-3 text-[22px] hover:bg-white hover:text-black transition-all">{s}</Link>
                        ))}
                    </div>
                    <div className="flex justify-between gap-4 items-center mt-18">

                        <div className="">
                            <p className="font-[500] text-[30px] text-[#5846FB]">
                                CoinFusion
                            </p>
                        </div>

                        <div className="flex gap-1">
                            <Link href="#" className="px-1 border-r border-white hover:underline hover:text-[#5846FB]">
                                Terms & conditions
                            </Link>
                            <Link href="#" className="px-1 border-r border-white hover:underline hover:text-[#5846FB]">
                                Sitemap
                            </Link>
                            <Link href="#" className="px-1 border-r border-white hover:underline hover:text-[#5846FB]">
                                Privacy Policy
                            </Link>
                            <Link href="#" className="px-1 hover:underline hover:text-[#5846FB]">
                                Cookies Policy
                            </Link>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    )
}