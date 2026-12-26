import { useState } from 'react';
import { Folder, FileText, FolderPlus, Pencil, Trash2, RotateCcw, HardDrive } from 'lucide-react';
import { playClick, playCorrect } from '../../utils/sound';

interface TreeNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  children?: TreeNode[];
}

const INITIAL_TREE: TreeNode = {
  id: 'd-drive',
  name: 'Du lieu (D:)',
  type: 'folder',
  children: [
    {
      id: 'truyen-tranh',
      name: 'Truyen tranh',
      type: 'folder',
      children: [
        { id: 'doremon', name: 'Do-re-mon', type: 'folder', children: [] },
        { id: 'conan', name: 'Co-nan', type: 'folder', children: [] },
        { id: 'trang-quynh', name: 'Trang Quynh', type: 'folder', children: [] },
        { id: 'anh-jpg', name: 'Anh.jpg', type: 'file' },
      ],
    },
    { id: 'truyen-co-tich', name: 'Truyen co tich', type: 'folder', children: [] },
    { id: 'danh-muc', name: 'Danh muc sach.xlsx', type: 'file' },
  ],
};

function findNode(root: TreeNode, id: string): TreeNode | null {
  if (root.id === id) return root;
  for (const ch of root.children ?? []) {
    const found = findNode(ch, id);
    if (found) return found;
  }
  return null;
}

function addFolder(root: TreeNode, parentId: string, newFolder: TreeNode): TreeNode {
  if (root.id === parentId && root.type === 'folder') {
    return { ...root, children: [...(root.children ?? []), newFolder] };
  }
  return { ...root, children: root.children?.map((ch) => addFolder(ch, parentId, newFolder)) };
}

function renameNode(root: TreeNode, targetId: string, newName: string): TreeNode {
  if (root.id === targetId) return { ...root, name: newName };
  return { ...root, children: root.children?.map((ch) => renameNode(ch, targetId, newName)) };
}

function deleteNode(root: TreeNode, targetId: string): TreeNode {
  return {
    ...root,
    children: root.children?.filter((ch) => ch.id !== targetId).map((ch) => deleteNode(ch, targetId)),
  };
}

interface Props {
  soundEnabled: boolean;
}

export function Topic3Interactive({ soundEnabled }: Props) {
  const [tree, setTree] = useState<TreeNode>(INITIAL_TREE);
  const [selectedId, setSelectedId] = useState<string>('d-drive');
  const [currentFolderId, setCurrentFolderId] = useState<string>('d-drive');
  const [newName, setNewName] = useState('');
  const [mode, setMode] = useState<'none' | 'create' | 'rename'>('none');
  const [message, setMessage] = useState('Nháy chọn ổ đĩa hoặc thư mục để xem bên trong. Thử tạo mới, đổi tên hoặc xoá thư mục!');

  const currentFolder = findNode(tree, currentFolderId) ?? tree;
  const selectedNode = findNode(tree, selectedId);

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    const exists = (currentFolder.children ?? []).some(
      (c) => c.type === 'folder' && c.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setMessage('Hai thư mục con trong cùng một thư mục không được trùng tên nhau! Hãy chọn tên khác.');
      return;
    }
    const id = `f-${Date.now()}`;
    setTree((prev) => addFolder(prev, currentFolder.id, { id, name: trimmed, type: 'folder', children: [] }));
    setSelectedId(id);
    setNewName('');
    setMode('none');
    playCorrect(soundEnabled);
    setMessage(`Đã tạo thư mục mới "${trimmed}" bên trong "${currentFolder.name}"!`);
  };

  const handleRename = () => {
    if (!selectedNode || selectedNode.id === 'd-drive') return;
    const trimmed = newName.trim();
    if (!trimmed) return;
    setTree((prev) => renameNode(prev, selectedNode.id, trimmed));
    setNewName('');
    setMode('none');
    playCorrect(soundEnabled);
    setMessage(`Đã đổi tên thành "${trimmed}"!`);
  };

  const handleDelete = () => {
    if (!selectedNode || selectedNode.id === 'd-drive') {
      setMessage('Không thể xoá ổ đĩa gốc D:. Hãy chọn một thư mục con hoặc tệp!');
      return;
    }
    playClick(soundEnabled);
    setTree((prev) => deleteNode(prev, selectedNode.id));
    if (currentFolderId === selectedNode.id) {
      setCurrentFolderId('d-drive');
    }
    setMessage(`Đã xoá "${selectedNode.name}". Hãy luôn cân nhắc kĩ trước khi xoá để tránh mất dữ liệu!`);
    setSelectedId('d-drive');
  };

  const renderTree = (node: TreeNode, depth = 0) => {
    const isSelected = node.id === selectedId;
    return (
      <div key={node.id}>
        <button
          type="button"
          onClick={() => {
            playClick(soundEnabled);
            setSelectedId(node.id);
            if (node.type === 'folder') {
              setCurrentFolderId(node.id);
            }
          }}
          style={{ paddingLeft: `${10 + depth * 18}px` }}
          className={`w-full flex items-center gap-2 py-2 pr-3 rounded-lg text-left text-sm transition-colors ${
            isSelected ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold' : 'text-[#172B4D] hover:bg-[#F4F7FA]'
          }`}
        >
          {node.id === 'd-drive' ? (
            <HardDrive className="w-4 h-4 text-slate-600 shrink-0" />
          ) : node.type === 'folder' ? (
            <Folder className="w-4 h-4 text-amber-500 fill-amber-200 shrink-0" />
          ) : (
            <FileText className="w-4 h-4 text-sky-600 shrink-0" />
          )}
          <span className="truncate">{node.name}</span>
        </button>
        {node.children?.map((ch) => renderTree(ch, depth + 1))}
      </div>
    );
  };

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#DCE4EE]">
        <div>
          <h3 className="text-xl font-bold text-[#172B4D]">Mô phỏng: This PC &amp; Cây thư mục (Bài 8 – 9)</h3>
          <p className="text-sm text-[#526480]">Thực hành tạo mới (New folder), đổi tên (Rename) và xoá (Delete) giống SGK trang 43 – 44</p>
        </div>
        <button
          type="button"
          onClick={() => {
            playClick(soundEnabled);
            setTree(INITIAL_TREE);
            setSelectedId('d-drive');
            setCurrentFolderId('d-drive');
            setMode('none');
            setMessage('Đã khôi phục cây thư mục ban đầu của ổ đĩa D:.');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#DCE4EE] text-[#526480] hover:text-[#172B4D] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Làm lại
        </button>
      </div>

      {/* Ribbon toolbar */}
      <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
        <button
          type="button"
          onClick={() => {
            playClick(soundEnabled);
            setMode('create');
            setNewName('');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
        >
          <FolderPlus className="w-4 h-4" />
          New folder
        </button>
        <button
          type="button"
          onClick={() => {
            if (!selectedNode || selectedNode.id === 'd-drive') {
              setMessage('Hãy chọn một thư mục con hoặc tệp trước khi đổi tên!');
              return;
            }
            playClick(soundEnabled);
            setMode('rename');
            setNewName(selectedNode.name);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-white border border-[#DCE4EE] text-[#172B4D] hover:border-[#2563EB] whitespace-nowrap shrink-0"
        >
          <Pencil className="w-4 h-4" />
          Rename
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-white border border-[#FECACA] text-rose-700 hover:bg-rose-50 whitespace-nowrap shrink-0"
        >
          <Trash2 className="w-4 h-4" />
          Delete
        </button>

        {mode !== 'none' && (
          <div className="flex items-center gap-2 flex-1 min-w-[220px]">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (mode === 'create') handleCreate();
                  else handleRename();
                }
              }}
              placeholder={mode === 'create' ? 'Nhập tên thư mục mới...' : 'Nhập tên mới...'}
              className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-[#2563EB] bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={mode === 'create' ? handleCreate : handleRename}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 whitespace-nowrap"
            >
              Enter
            </button>
            <button
              type="button"
              onClick={() => setMode('none')}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg text-[#526480] hover:text-[#172B4D]"
            >
              Huỷ
            </button>
          </div>
        )}
      </div>

      {/* Explorer Split */}
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4">
        <div className="border border-[#DCE4EE] rounded-xl p-2 bg-white max-h-[290px] overflow-y-auto">
          <div className="text-xs font-semibold text-[#526480] px-2.5 pb-2 border-b border-[#DCE4EE] mb-1">
            Khung bên trái (Cây thư mục)
          </div>
          {renderTree(tree)}
        </div>
        <div className="border border-[#DCE4EE] rounded-xl p-4 bg-[#F8FAFC] flex flex-col">
          <div className="text-xs font-semibold text-[#526480] pb-2 border-b border-[#DCE4EE] mb-3">
            Khung bên phải · Đang mở: <span className="text-[#172B4D]">{currentFolder.name}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1">
            {(currentFolder.children ?? []).length === 0 ? (
              <div className="col-span-full flex items-center justify-center text-sm text-[#526480] py-8">
                Thư mục này đang trống. Bấm New folder để thêm thư mục con!
              </div>
            ) : (
              (currentFolder.children ?? []).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setSelectedId(item.id);
                    if (item.type === 'folder') {
                      setMessage(`Đã chọn thư mục "${item.name}". Bấm đúp (hoặc chọn ở khung trái) để mở.`);
                    } else {
                      setMessage(`Đã tìm thấy tệp "${item.name}" trong thư mục "${currentFolder.name}"!`);
                    }
                  }}
                  onDoubleClick={() => {
                    if (item.type === 'folder') {
                      setCurrentFolderId(item.id);
                      setSelectedId(item.id);
                    }
                  }}
                  className={`p-3 rounded-xl border text-center flex flex-col items-center gap-2 transition-colors ${
                    selectedId === item.id
                      ? 'bg-[#EFF6FF] border-[#2563EB]'
                      : 'bg-white border-[#DCE4EE] hover:border-[#93C5FD]'
                  }`}
                >
                  {item.type === 'folder' ? (
                    <Folder className="w-10 h-10 text-amber-500 fill-amber-200" />
                  ) : (
                    <FileText className="w-10 h-10 text-sky-600" />
                  )}
                  <span className="text-xs font-semibold text-[#172B4D] break-words w-full">{item.name}</span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="text-sm text-[#172B4D] bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl px-4 py-3">
        {message}
      </div>
    </div>
  );
}
