import { Keep } from "./Phrases";

const questions = {
  online: [
    { question: "途中の回からでも参加できますか？", answer: "開催途中からいつでも参加できます。ご自宅などからZoomで受講するオンライン講座です。" },
    { question: "過去のアーカイブだけを1回ずつ購入できますか？", answer: "はい。1回1,500円で購入できます。「回を選んで単発購入する」から決済画面へ進み、「購入する回」で視聴したい回を選んでください。複数回をご希望の場合は、1回ずつご購入ください。" },
    { question: "購入したアーカイブは、どうすれば視聴できますか？", answer: "決済時に入力したメールアドレスへ、運営から選んだ回の視聴URLを個別にお送りします。開催前の回は、ライブ参加情報と、アーカイブ公開後に視聴URLをご案内します。単発購入にYOORの会員登録は不要です。" },
    { question: "全10回パスと単発購入では、アーカイブの範囲が違いますか？", answer: "全10回パスでは全回、単発購入では購入時に選んだ1回のアーカイブをご覧いただけます。過去の回も単発購入の対象です。" },
    { question: "申し込みはどこからできますか？", answer: "このページの「全10回パスで参加する」または「回を選んで単発購入する」から、それぞれの申し込み先へお進みください。" },
  ],
  real: [
    { question: "初めてでも、深層編から参加できますか？", answer: "表層編を受けていなくても参加できます。深層編の冒頭に要点を共有し、分からない言葉や背景はその場で問い直せます。" },
    { question: "会場と参加費は毎回同じですか？", answer: "開催日ごとの案内で、会場・住所・参加費をご確認ください。日程によって会場が異なります。" },
    { question: "LINEで申し込むと、その時点で参加確定ですか？", answer: "LINE申し込みの回は、運営からの返信をもって参加確定となります。まずは開催日ごとの参加方法をご確認ください。" },
  ],
} as const;

export default function ParticipationQuestions({ kind }: { kind: keyof typeof questions }) {
  return <section className="border-y border-sumi/15 bg-paper px-5 py-12 md:py-16" aria-labelledby="participation-questions">
    <div className="mx-auto max-w-4xl">
      <h2 id="participation-questions" className="text-2xl font-bold">参加について、よくあるご質問</h2>
      <div className="mt-6 divide-y divide-sumi/15">
        {questions[kind].map((item) => <details key={item.question} className="py-5">
          <summary className="cursor-pointer font-bold leading-7"><Keep text={item.question} /></summary>
          <p className="mt-3 text-sm leading-8 text-sumi/85"><Keep text={item.answer} /></p>
        </details>)}
      </div>
    </div>
  </section>;
}
