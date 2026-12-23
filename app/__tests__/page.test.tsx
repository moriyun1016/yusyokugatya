
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Home from "../app/page";
import { dishes } from "../data/dishes";

describe("YoruMesi", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, dishes }),
    });
  });

  // テスト1：APIから料理データを取得する
  test("APIから料理データを取得する", async () => {
    render(<Home />);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith("/api/dishes");
    });
  });

  // テスト2：読み込み中の表示
  test("読み込み中はメッセージを表示する", () => {
    global.fetch = jest.fn(() => new Promise(() => {}));

    render(<Home />);

    expect(
      screen.getByText("料理を読み込んでいます... 🍳")
    ).toBeInTheDocument();
  });

  // テスト3：API取得失敗時のエラー表示
  test("API取得に失敗するとエラーを表示する", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("API Error"));

    render(<Home />);

    expect(
      await screen.findByText("料理データを読み込めませんでした")
    ).toBeInTheDocument();
  });

test("3種類の料理カテゴリを表示する", async () => {
  render(<Home />);

  expect(await screen.findAllByText("🍖 主菜")).toHaveLength(2);
  expect(screen.getAllByText("🥗 副菜")).toHaveLength(2);
  expect(screen.getAllByText("🍲 汁物")).toHaveLength(2);
});

  // テスト5：全部回すボタン
test("全部回すボタンを押すと各ボタンがSTOPになる", async () => {
  render(<Home />);

  await screen.findAllByText("🍖 主菜");

  fireEvent.click(screen.getByRole("button", { name: "🎲 全部回す！" }));

  expect(screen.getAllByRole("button", { name: "STOP！" })).toHaveLength(3);
});

  // テスト6：全部ストップボタン
test("全部ストップボタンを押すと各ボタンが回すになる", async () => {
  render(<Home />);

  await screen.findAllByText("🍖 主菜");

  fireEvent.click(screen.getByRole("button", { name: "🎲 全部回す！" }));
  fireEvent.click(screen.getByRole("button", { name: "✋ 全部ストップ！" }));

  expect(screen.getAllByRole("button", { name: "回す！" })).toHaveLength(3);
});
});
