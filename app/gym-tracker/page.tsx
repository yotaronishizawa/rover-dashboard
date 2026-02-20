"use client";

import { useState } from "react";

interface WorkoutRecord {
  id: string;
  exercise: string;
  weight: string;
  reps: string;
  sets: string;
  date: string;
}

export default function GymTrackerPage() {
  const [activeTab, setActiveTab] = useState<"record" | "history" | "stats">("record");
  const [exercise, setExercise] = useState("");
  const [weight, setWeight] = useState("60");
  const [reps, setReps] = useState("10");
  const [sets, setSets] = useState("3");
  const [records, setRecords] = useState<WorkoutRecord[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    if (!exercise.trim()) {
      alert("種目を入力してください");
      return;
    }

    const newRecord: WorkoutRecord = {
      id: Date.now().toString(),
      exercise,
      weight,
      reps,
      sets,
      date: new Date().toLocaleString("ja-JP"),
    };

    setRecords([newRecord, ...records]);

    // フォームをリセット
    setExercise("");
    setWeight("60");
    setReps("10");
    setSets("3");

    // 成功メッセージを表示
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="h-full w-full bg-white flex flex-col font-dm-sans">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-[24px] font-[700] text-[var(--text-primary)]">
          Today&apos;s Workout
        </h1>
        <p className="text-[14px] font-[500] text-[var(--text-secondary)]">
          Feb 5, 2026
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-[var(--primary)] text-white px-6 py-3 rounded-[12px] shadow-lg z-50 animate-bounce">
          <p className="text-[14px] font-[600]">✅ 記録を追加しました！</p>
        </div>
      )}

      {/* Content - Scrollable */}
      <div className="flex-1 overflow-auto px-6 flex flex-col gap-5">
        {activeTab === "record" && (
          <>
            {/* Hamster Section */}
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="w-[120px] h-[120px] rounded-[60px] overflow-hidden relative bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center">
            <span className="text-[48px]">
              {records.length === 0 ? "🐹" : records.length < 5 ? "💪🐹" : "🏆🐹"}
            </span>
          </div>
          <p className="text-[16px] font-[600] text-[var(--text-primary)]">
            {records.length === 0
              ? "ガリガリハムスター"
              : records.length < 5
              ? "がんばるハムスター"
              : "マッチョハムスター"}
          </p>
          <p className="text-[14px] font-normal text-[var(--text-secondary)]">
            {records.length === 0
              ? "筋トレを始めよう！"
              : records.length < 5
              ? "いい調子だよ！"
              : "すごい！継続は力なり！"}
          </p>
        </div>

        {/* Stats Row */}
        <div className="flex gap-3 w-full">
          <div className="flex-1 bg-[var(--bg-secondary)] rounded-[16px] p-4 flex flex-col gap-1">
            <p className="text-[28px] font-[700] text-[var(--text-primary)]">{records.length}</p>
            <p className="text-[12px] font-[500] text-[var(--text-secondary)]">
              今週の回数
            </p>
          </div>
          <div className="flex-1 bg-[var(--bg-secondary)] rounded-[16px] p-4 flex flex-col gap-1">
            <p className="text-[28px] font-[700] text-[var(--text-primary)]">{records.length}</p>
            <p className="text-[12px] font-[500] text-[var(--text-secondary)]">
              平均/週
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="flex flex-col gap-4 pb-6">
          <h2 className="text-[18px] font-[700] text-[var(--text-primary)]">
            ワークアウトを記録
          </h2>

          {/* Exercise Input */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-[500] text-[var(--text-tertiary)]">
              種目
            </label>
            <div className="flex items-center h-[48px] bg-[var(--bg-secondary)] rounded-[12px] px-4">
              <input
                type="text"
                placeholder="ベンチプレス"
                value={exercise}
                onChange={(e) => setExercise(e.target.value)}
                className="w-full bg-transparent text-[15px] font-normal text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] outline-none"
              />
            </div>
          </div>

          {/* Weight and Reps Row */}
          <div className="flex gap-3 w-full">
            <div className="flex-1 flex flex-col gap-[6px]">
              <label className="text-[14px] font-[500] text-[var(--text-tertiary)]">
                重量 (kg)
              </label>
              <div className="flex items-center h-[48px] bg-[var(--bg-secondary)] rounded-[12px] px-4">
                <input
                  type="number"
                  placeholder="60"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-transparent text-[15px] font-normal text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] outline-none"
                />
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-[6px]">
              <label className="text-[14px] font-[500] text-[var(--text-tertiary)]">
                回数
              </label>
              <div className="flex items-center h-[48px] bg-[var(--bg-secondary)] rounded-[12px] px-4">
                <input
                  type="number"
                  placeholder="10"
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  className="w-full bg-transparent text-[15px] font-normal text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] outline-none"
                />
              </div>
            </div>
          </div>

          {/* Sets Input */}
          <div className="flex flex-col gap-[6px] w-full">
            <label className="text-[14px] font-[500] text-[var(--text-tertiary)]">
              セット数
            </label>
            <div className="flex items-center h-[48px] bg-[var(--bg-secondary)] rounded-[12px] px-4">
              <input
                type="number"
                placeholder="3"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
                className="w-full bg-transparent text-[15px] font-normal text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] outline-none"
              />
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="flex items-center justify-center h-[52px] bg-[var(--primary)] rounded-[16px] gap-2 w-full hover:bg-[#FF5555] transition-colors"
          >
            <span className="material-symbols-outlined text-white text-[20px]" style={{ fontWeight: 100 }}>
              add
            </span>
            <span className="text-[16px] font-[600] text-white">
              記録を追加
            </span>
          </button>
        </div>
        </>
        )}

        {activeTab === "history" && (
          <div className="flex flex-col gap-4 pb-6">
            <h2 className="text-[18px] font-[700] text-[var(--text-primary)]">
              ワークアウト履歴
            </h2>
            {records.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <span className="text-[48px]">📝</span>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  まだ記録がありません
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {records.map((record) => (
                  <div
                    key={record.id}
                    className="bg-[var(--bg-secondary)] rounded-[16px] p-4 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-[16px] font-[600] text-[var(--text-primary)]">
                        {record.exercise}
                      </h3>
                      <span className="text-[12px] text-[var(--text-secondary)]">
                        {record.date}
                      </span>
                    </div>
                    <div className="flex gap-4 text-[14px] text-[var(--text-tertiary)]">
                      <span>重量: {record.weight}kg</span>
                      <span>回数: {record.reps}回</span>
                      <span>セット: {record.sets}セット</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "stats" && (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span className="text-[48px]">📊</span>
            <p className="text-[14px] text-[var(--text-secondary)]">
              統計機能は準備中です
            </p>
          </div>
        )}
      </div>

      {/* Tab Bar */}
      <div className="flex items-center justify-between h-[80px] bg-white px-10 py-3 border-t border-[var(--border-color)]">
        <button
          onClick={() => setActiveTab("record")}
          className="flex flex-col items-center gap-1"
        >
          <span
            className={`material-symbols-outlined text-[24px] ${
              activeTab === "record" ? "text-[var(--primary)]" : "text-[var(--tab-inactive)]"
            }`}
            style={{ fontWeight: 100 }}
          >
            fitness_center
          </span>
          <span
            className={`text-[10px] ${
              activeTab === "record"
                ? "font-[600] text-[var(--primary)]"
                : "font-[500] text-[var(--tab-inactive)]"
            }`}
          >
            記録
          </span>
        </button>

        <button
          onClick={() => setActiveTab("history")}
          className="flex flex-col items-center gap-1"
        >
          <span
            className={`material-symbols-outlined text-[24px] ${
              activeTab === "history" ? "text-[var(--primary)]" : "text-[var(--tab-inactive)]"
            }`}
            style={{ fontWeight: 100 }}
          >
            history
          </span>
          <span
            className={`text-[10px] ${
              activeTab === "history"
                ? "font-[600] text-[var(--primary)]"
                : "font-[500] text-[var(--tab-inactive)]"
            }`}
          >
            履歴
          </span>
        </button>

        <button
          onClick={() => setActiveTab("stats")}
          className="flex flex-col items-center gap-1"
        >
          <span
            className={`material-symbols-outlined text-[24px] ${
              activeTab === "stats" ? "text-[var(--primary)]" : "text-[var(--tab-inactive)]"
            }`}
            style={{ fontWeight: 100 }}
          >
            trending_up
          </span>
          <span
            className={`text-[10px] ${
              activeTab === "stats"
                ? "font-[600] text-[var(--primary)]"
                : "font-[500] text-[var(--tab-inactive)]"
            }`}
          >
            統計
          </span>
        </button>
      </div>
    </div>
  );
}
