import React from 'react';

interface SearchBarProps {
  searchKeyword: string;
  onSearchKeywordChange: (keyword: string) => void;
  selectedTag: string;
  onSelectTag: (tag: string) => void;
  availableTags: string[];
  favoriteOnly: boolean;
  onToggleFavoriteOnly: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchKeyword,
  onSearchKeywordChange,
  selectedTag,
  onSelectTag,
  availableTags,
  favoriteOnly,
  onToggleFavoriteOnly,
}) => {
  return (
    <div style={{ padding: '12px 20px 4px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {/* Search Input and Favorite Toggle */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <div style={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
        }}>
          <span style={{ position: 'absolute', left: '12px', fontSize: '15px', color: 'var(--text-secondary)' }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="店舗名・住所・メモで検索..."
            value={searchKeyword}
            onChange={(e) => onSearchKeywordChange(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(30, 41, 59, 0.6)',
              border: '1px solid var(--border-glass)',
              borderRadius: 'var(--radius-md)',
              padding: '10px 12px 10px 38px',
              color: 'var(--text-primary)',
              fontSize: '13px',
              outline: 'none',
              transition: 'all 0.2s',
            }}
          />
          {searchKeyword && (
            <button
              onClick={() => onSearchKeywordChange('')}
              style={{
                position: 'absolute',
                right: '10px',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Favorite Filter Toggle */}
        <button
          onClick={onToggleFavoriteOnly}
          title={favoriteOnly ? 'お気に入りフィルター解除' : 'お気に入りだけ表示'}
          style={{
            background: favoriteOnly ? 'rgba(212, 175, 55, 0.2)' : 'rgba(30, 41, 59, 0.6)',
            border: `1px solid ${favoriteOnly ? 'var(--border-gold)' : 'var(--border-glass)'}`,
            borderRadius: 'var(--radius-md)',
            padding: '0 14px',
            color: favoriteOnly ? 'var(--accent-gold-light)' : 'var(--text-secondary)',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
        >
          {favoriteOnly ? '⭐' : '☆'}
        </button>
      </div>

      {/* Tag / Area Filter Chips */}
      {availableTags.length > 0 && (
        <div style={{
          display: 'flex',
          gap: '6px',
          overflowX: 'auto',
          paddingBottom: '4px',
          scrollbarWidth: 'none',
        }}>
          <button
            onClick={() => onSelectTag('')}
            style={{
              background: selectedTag === '' ? 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)' : 'rgba(30, 41, 59, 0.5)',
              border: selectedTag === '' ? '1px solid transparent' : '1px solid var(--border-glass)',
              borderRadius: '16px',
              padding: '5px 12px',
              color: selectedTag === '' ? '#0b0f19' : 'var(--text-secondary)',
              fontSize: '11px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            すべて
          </button>
          {availableTags.map((tag) => (
            <button
              key={tag}
              onClick={() => onSelectTag(tag)}
              style={{
                background: selectedTag === tag ? 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)' : 'rgba(30, 41, 59, 0.5)',
                border: selectedTag === tag ? '1px solid transparent' : '1px solid var(--border-glass)',
                borderRadius: '16px',
                padding: '5px 12px',
                color: selectedTag === tag ? '#0b0f19' : 'var(--text-secondary)',
                fontSize: '11px',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
