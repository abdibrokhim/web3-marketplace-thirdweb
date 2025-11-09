"use client";

import thirdwebIcon from "@public/thirdweb.svg";
import Image from "next/image";
import { ConnectButton } from "thirdweb/react";
import { client, wallets } from "./client";

export default function Home() {
  return (
    <main className="p-4 pb-10 min-h-[100vh] flex items-center justify-center container max-w-screen-lg mx-auto">
      <div className="py-20">
        <Header />

        <div className="flex justify-center mb-20">
          <ConnectButton
            auth={{
              async doLogin(params) {
                // call your backend to verify the signed payload passed in params
                return Promise.resolve();
              },
              async doLogout() {
                // call your backend to logout the user if needed
                return Promise.resolve();
              },
              async getLoginPayload(params) {
                // call your backend and return the payload
                return Promise.resolve({
                  address: params.address,
                  chainId: params.chainId,
                  domain: "example.com",
                  statement: "Sign in with Ethereum to the app",
                  version: "1",
                  nonce: "1234567890",
                  issued_at: new Date().toISOString(),
                  expiration_time: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
                  invalid_before: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
                  resources: ["https://example.com"],
                });
              },
              async isLoggedIn(address) {
                // call your backend to check if the user is logged in
                return Promise.resolve(true);
              },
            }}
            client={client}
            appMetadata={{
              name: "Example App",
              url: "https://example.com",
            }}
            connectModal={{
              privacyPolicyUrl: "https://yaps.gg/",
              size: "compact",
              termsOfServiceUrl: "https://yaps.gg/",
              titleIcon: "https://iili.io/KbWcD2n.png",
            }}
            wallets={wallets}
          />
        </div>

        <ThirdwebResources />
      </div>
    </main>
  );
}

function Header() {
  return (
    <header className="flex flex-col items-center mb-20 md:mb-20">
      <Image
        src={thirdwebIcon}
        alt=""
        className="size-[150px] md:size-[150px]"
        style={{
          filter: "drop-shadow(0px 0px 24px #a726a9a8)",
        }}
      />

      <h1 className="text-2xl md:text-6xl font-semibold md:font-bold tracking-tighter mb-6 text-zinc-100">
        thirdweb SDK
        <span className="text-zinc-300 inline-block mx-1"> + </span>
        <span className="inline-block -skew-x-6 text-blue-500"> Next.js </span>
      </h1>

      <p className="text-zinc-300 text-base">
        Read the{" "}
        <code className="bg-zinc-800 text-zinc-300 px-2 rounded py-1 text-sm mx-1">
          README.md
        </code>{" "}
        file to get started.
      </p>
    </header>
  );
}

function ThirdwebResources() {
  return (
    <div className="grid gap-4 lg:grid-cols-3 justify-center">
      <ArticleCard
        title="thirdweb SDK Docs"
        href="https://portal.thirdweb.com/typescript/v5"
        description="thirdweb TypeScript SDK documentation"
      />

      <ArticleCard
        title="Components and Hooks"
        href="https://portal.thirdweb.com/typescript/v5/react"
        description="Learn about the thirdweb React components and hooks in thirdweb SDK"
      />

      <ArticleCard
        title="thirdweb Dashboard"
        href="https://thirdweb.com/dashboard"
        description="Deploy, configure, and manage your smart contracts from the dashboard."
      />
    </div>
  );
}

function ArticleCard(props: {
  title: string;
  href: string;
  description: string;
}) {
  return (
    <a
      href={props.href + "?utm_source=next-template"}
      target="_blank"
      className="flex flex-col border border-zinc-800 p-4 rounded-lg hover:bg-zinc-900 transition-colors hover:border-zinc-700"
    >
      <article>
        <h2 className="text-lg font-semibold mb-2">{props.title}</h2>
        <p className="text-sm text-zinc-400">{props.description}</p>
      </article>
    </a>
  );
}
