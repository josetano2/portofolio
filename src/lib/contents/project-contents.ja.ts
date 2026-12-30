// Japanese text, keyed by the English label or project slug in project-contents.ts.

export const labels: Record<string, string> = {
  "Web Application": "Webアプリ",
  "Web3 Application": "Web3アプリ",
  "Mobile Application": "モバイルアプリ",
  Game: "ゲーム",
  "Programming Languages": "プログラミング言語",
  Database: "データベース",
  Frameworks: "フレームワーク",
  "2nd Winner of CodeFest Hackathon 3.0": "CodeFest Hackathon 3.0 準優勝",
  "2nd Winner of CodeFest Chain Fusion Hackathon":
    "CodeFest Chain Fusion Hackathon 準優勝",
  "Best Teaching Index": "Best Teaching Index（最優秀授業評価）",
  "Garudahacks Hackathon": "Garudahacks ハッカソン",
  "IT Developer Intern@Blibli": "IT開発インターン@Blibli",
  "Full-Time Laboratory Assistant@Binus":
    "ラボラトリーアシスタント（フルタイム）@Binus",
  "Part-Time Laboratory Assistant@Binus":
    "ラボラトリーアシスタント（パートタイム）@Binus",
};

export const myself =
  "はじめまして、Jose Jonathan Tanoです。コンピュータサイエンスを専攻して卒業しました。テクノロジーと、新しいことを学ぶのが大好きです。今はWeb開発のスキルを磨くことに力を入れていて、使いやすく、効率的で、洗練されたソフトウェアを作ることを目指しています。";

// "~" separates paragraphs, as in the English text.
export const explanations: Record<string, string> = {
  travelohi:
    "TraveloHIは、航空券の予約とホテルの客室予約がオンラインでできるフルスタックのWebアプリです。有名な旅行サイトTraveloka.comを再現するプロジェクトとして制作しました。プロモーションコードの利用、取引履歴や有効なチケット、予約内容の確認、ホテルや航空便の検索と絞り込みなど、さまざまな機能を備えています。特徴的なのは、風景写真をアップロードすると、AIがその画像を判定する機能です。~フロントエンドはReactとSCSS、バックエンドはGoとFlaskで開発しました。REST APIを採用し、データベースにはPostgreSQLを使用しています。画像判定のモデルはAlexNetです。ユーザー認証にはJWTを使い、Cookieに保存しています。",
  noteki:
    "Notekiは、学習ノートを質の高いAnkiフラッシュカードに変換する、AIを活用したWebアプリです。AIがノートを整えて誤りを直し、わかりやすい解説を加え、元のノートに足りない例文も文脈に合わせて作成します。カード作りを自動化することで、効率よく学習でき、覚えた内容も定着しやすくなります。私自身は主に、JLPT（日本語能力試験）の勉強で日本語文法のカードを作るために使っています。",
  easywork:
    "EasyWorkは、インドネシアの失業を減らし、賃金格差の問題に取り組むために作った、AIを活用したアプリです。近年、失業は深刻さを増しており、金融リテラシーや学校教育、スキルを身につける機会の不足がそれに拍車をかけています。この問題は、スキルが限られている人だけでなく、十分な能力があるのに仕事が見つからない人にも影響しています。そこで私たちのチームは、人と仕事の機会をつなぎ、やりがいのある職に就けるよう支援するプラットフォームを作ろうと考えました。~誰でも簡単に使えるように設計しています。学歴や職歴などの情報を入力すると、さまざまな求人への適性をアプリが判定します。大規模言語モデル、ベクトルデータベース、Pinecone AIを活用して仕事探しを自動化し、一人ひとりに合った求人を効率よく提案します。フロントエンドはNext.jsとTailwindで構築しました。Garudahacksハッカソンで、Christopher Alden、Darryl Christopher、Theo Justinとともに4人チームで36時間かけて制作しました。",
  sunshine:
    "Sunshineは、Internet Computer上でプログラミング言語Motokoを使って開発したリアルタイムチャットアプリです。Internet Identityによる本人確認を通じてユーザー同士がやり取りでき、暗号資産の取引にも対応しています。さらに、一緒に楽しめるインタラクティブなゲーム機能も備えています。認証にもInternet Identityを使っているため、従来のユーザー名とパスワードは不要で、生体認証で本人確認ができます。~フロントエンドはReactとTailwindで構築しました。受信メッセージをすべて処理するバックエンドには、Internet Computer専用に設計された言語Motokoを使用しています。Theo Justin、Ryan Wantouwとの3人チームで制作しました。",
  cropwhisper:
    "CropWhisperは、農業の専門家や土壌検査機関、農業の専門教育に頼ることなく、小規模農家が作物の病気を特定し、対処できるよう支援する、エンドツーエンドのマルチモーダルなエージェント型AIシステムです。農家は、被害を受けた作物の写真、症状の簡単な説明、所在地を送るだけで、あとはCropWhisperが対応します。~Qwen3-VLとQwen3 Reasoningを使った8つのエージェントのパイプラインが、AMD Instinct MI300X GPU上のvLLMで動作し、段階的に問題を分析します。まず視覚言語エージェントが、先入観を排して作物の見た目を詳細に記述します。次に診断エージェントが、その記述を農家の説明、世界規模の土壌データベースISRIC SoilGridsの実際の土壌データ、確認済みの病害190件を収めたRAGデータベースと照合します。続いて検証エージェントが診断の妥当性を厳しく確かめ、最後に行動計画エージェントが、すぐに取るべき対応、費用の見積もり、7日間の観察チェックリスト、専門家に相談すべき基準を優先順位付きのレポートにまとめます。~確信度が低い場合は、追加の情報を求めます。4つのエージェントによる追跡用パイプラインが新しい写真を受け取って再分析し、変更点をCONTRADICT（矛盾）、MODIFY（修正）、KEEP（維持）に分類した差分形式で報告します。これを診断に確信が持てるまで繰り返します。~将来的には、リアルタイムのカメラ、農家の現地語による音声入出力、GPSによる位置の自動検出、オフラインでの初期判定を備えたモバイルアプリを目指しています。2Gや3Gの回線でも使え、読み書きができなくても利用できる設計です。AMD Instinct MI300X、ROCm、vLLM、Qwen3-VL、Qwen3 Reasoning、LangGraph、Supabaseを使って構築しました。",
  recall:
    "Recallは、フラッシュカードをオンラインで共有し、SuperMemo 2（SM2）アルゴリズムで効率よく学習できるモバイルアプリです。新しいことを素早く効率的に学びたい人のために作りました。間隔反復システム（SRS）を使って、今復習すべきカードを判断します。自分の学習用にデッキを作ることも、ほかのユーザーがオンラインで公開しているデッキを見ることもできます。カードを復習したあとは、バックエンドのSM2アルゴリズムに基づく復習結果のまとめを確認できます。~KotlinによるAndroidアプリで、画面のレイアウトにはJetpack Composeを使用しています。バックエンドはFirebaseとJava Springで構築しました。Darren Maverickと2人で制作しました。",
  "the-adventure-of-tpa":
    "The Adventure of Tim, Patrick, and Araszkiewicz（TPA）は、Unityで開発したクエスト型のRPGで、変化に富んだバトルシステムと没入感のある世界が特徴です。勇敢な騎士Tim、犬の騎士Patrick、魔法使いAraszkiewiczの3人の旅を描きます。プレイヤーは町を探索し、クエストを受けたり、ポーションを買ってキャラクターを強化したりできます。クエストの一つに、押し寄せる敵からクリスタルを守るものがあります。できるだけ多くの敵を倒してポイントを稼ぐのが目標で、クリスタルが破壊されるか、3人全員が倒れるとゲーム終了です。終了後は、成績に応じてゲーム内のお金を獲得できます。~UnityとC#で制作し、マップ生成と経路探索に複数のアルゴリズムを使っています。マップ上の障害物のランダム生成には二分空間分割（BSP）とプリム法を、敵の経路探索にはA*アルゴリズムを採用しました。",
  tarzan:
    "TarZaNは、Unityで開発したRPGとタワーディフェンスを組み合わせたゲームです。プレイヤーは多様なバイオームを探索し、野生動物を手なずけながら、次々と押し寄せる敵を迎え撃つタワーディフェンスに挑みます。目的は敵からツリーハウスを守ることで、タワーディフェンスを通じて経験値（XP）を獲得できます。準備が整ったら、最後のボスに挑んでゲームクリアを目指します。タワーディフェンス以外でも、歩く、走る、登る、さらにはグラップリングフックで移動するなどして、バイオームを自由に探索できます。手なずけたペットは冒険を助けてくれます。~UnityとC#で制作し、さまざまなアルゴリズムを活用しています。障害物の生成には波動関数崩壊（WFC）アルゴリズムを、ツリーハウスへ向かう敵の経路の最適化にはA*アルゴリズムを、野生動物の移動と経路探索にはNavMeshを使用しました。",
  sunshinefi:
    "SunshineFiは、ブロックチェーン上でプロジェクトの資金調達と運営ができる、SocialFiとクラウドファンディングのプラットフォームです。プロジェクトの試作品を投稿でき、AIによる感情分析（NLP）でコミュニティの反応を把握し、評価します。不適切な内容や詐欺の疑いなどに関する否定的なコメントを検出すると、該当する投稿をDAOの仕組みで自動的に管理し、信頼できるプロジェクトだけが広まるようにします。プロジェクトが承認されてdAppに保存されると、ユーザーはクラウドファンディングで支援できるようになり、Web3分野の革新と成長につながります。~フロントエンドはReactとTailwindで構築しました。すべての投稿を扱うバックエンドには、Internet Computer専用に設計された言語Motokoを使用しています。Sunshineと同じく、ユーザーの識別と認証にはInternet Identityを利用しています。バリ島で開催されたChain Fusion HackerHouseハッカソンで、Theo Justin、Ryan Wantouwとの3人チームで36時間かけて制作しました。",
};
