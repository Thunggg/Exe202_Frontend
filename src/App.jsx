import { useEffect, useMemo, useRef, useState } from 'react';
import { initExperience } from './experience/initExperience.js';

export default function App() {
  const expRef = useRef(null);
  const [selectedId, setSelectedId] = useState(null);
  const [votedIds, setVotedIds] = useState(() => new Set());
  const [isVoting, setIsVoting] = useState(false);

  const candidates = useMemo(
    () => [
      {
        id: 'candidate-1',
        name: 'Ứng viên A',
        age: 28,
        district: 'Quận 1',
        bio: 'Tập trung minh bạch, chuyển đổi số và cải thiện trải nghiệm người dân.',
      },
      {
        id: 'candidate-2',
        name: 'Ứng viên B',
        age: 35,
        district: 'Quận 3',
        bio: 'Ưu tiên an sinh, giáo dục và các chương trình hỗ trợ cộng đồng.',
      },
      {
        id: 'candidate-3',
        name: 'Ứng viên C',
        age: 42,
        district: 'Thủ Đức',
        bio: 'Tập trung hạ tầng, kinh tế địa phương và hỗ trợ doanh nghiệp nhỏ.',
      },
    ],
    []
  );

  useEffect(() => {
    const api = initExperience({
      onSelectCandidate: (id) => setSelectedId(id),
      onVoteComplete: (id) => {
        setVotedIds((prev) => new Set(prev).add(id));
        setIsVoting(false);
      },
    });
    expRef.current = api;
    return () => api.dispose();
  }, []);

  const selectedVoter = candidates.find((v) => v.id === selectedId) ?? null;
  const hasVoted = selectedId ? votedIds.has(selectedId) : false;

  const close = () => {
    if (isVoting) return;
    setSelectedId(null);
  };

  const vote = async () => {
    if (!selectedId || hasVoted || isVoting) return;
    setIsVoting(true);
    try {
      await expRef.current?.vote?.(selectedId);
    } catch {
      setIsVoting(false);
    }
  };

  return (
    <>
      {selectedVoter && (
        <div className="voter-modal__backdrop" role="presentation" onClick={close}>
          <div
            className="voter-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="voter-modal__close" onClick={close} aria-label="Đóng">
              ×
            </button>
            <div className="voter-modal__title">
              <div className="voter-modal__badge">{selectedVoter.name}</div>
              <div className="voter-modal__meta">
                {selectedVoter.age} tuổi • {selectedVoter.district}
              </div>
            </div>

            <div className="voter-modal__body">{selectedVoter.bio}</div>

            <div className="voter-modal__actions">
              <button
                className="voter-modal__btn"
                onClick={vote}
                disabled={hasVoted || isVoting}
              >
                {hasVoted ? 'Đã vote' : isVoting ? 'Đang bỏ phiếu...' : 'Vote'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

