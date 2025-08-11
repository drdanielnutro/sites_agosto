import os
from PIL import Image
from pathlib import Path
import shutil

# --- Configurações ---
SOURCE_FOLDER = Path(r"C:\Users\User\OneDrive\Documentos\Google Ads\google_site_masculino\imagens\Novas")
BACKUP_FOLDER = Path(r"C:\Users\User\OneDrive\Documentos\Google Ads\google_site_masculino\imagens\Novas\backup")
REPORT_FILE = Path("optimization_report.txt")

# Qualidade para salvar PNGs otimizados (0-95, onde 95 é a melhor qualidade, mas menor compressão)
# Pillow usa 'optimize=True' para PNGs, o que é bom. 'compress_level' (0-9) pode ser usado para mais controle.
# Nível 9 é compressão máxima, 0 é sem compressão.
PNG_COMPRESS_LEVEL = 7  # Máxima compressão para PNG
WEBP_QUALITY = 100       # Qualidade para WebP (0-100)

# Dimensões máximas (largura, altura)
# Se uma dimensão for None, ela será calculada para manter a proporção.
# Se ambas forem None, a imagem não será redimensionada.
IMAGE_DIMENSIONS_RULES = {
    # Regras originais mantidas
    "problema": (600, 400),
    "plano": (400, 300),
    "fracasso": (300, 200),
    "sucesso": (300, 200),
    "logo-header": (300, 100),
    "hero-bg": (1920, 1080),
    "hero": (720, 1080), # Adicionando regra para novoHero
    "dr-daniel": (800, None), # Exemplo: largura máxima, altura proporcional
    "empatia-medico": (1000, None), # Exemplo: largura máxima, altura proporcional
    

}
DEFAULT_MAX_WIDTH = 1200 # Para imagens sem regra específica

# --- Funções Auxiliares ---

def get_target_dimensions(filename_stem):
    """Retorna as dimensões (largura, altura) baseadas no nome do arquivo."""
    filename_lower = filename_stem.lower()
    
    # Verificar palavras-chave em ordem de prioridade (mais específicas primeiro)
    for keyword, dims in IMAGE_DIMENSIONS_RULES.items():
        if keyword.lower() in filename_lower:
            return dims
    return (DEFAULT_MAX_WIDTH, None) # Largura máxima, altura proporcional

def ensure_dir_exists(path):
    """Garante que um diretório exista."""
    path.mkdir(parents=True, exist_ok=True)

def get_human_readable_size(size_bytes):
    """Converte bytes para um formato legível (KB, MB)."""
    if size_bytes < 1024:
        return f"{size_bytes} bytes"
    elif size_bytes < 1024**2:
        return f"{size_bytes/1024:.2f} KB"
    else:
        return f"{size_bytes/1024**2:.2f} MB"

def optimize_image(image_path, original_size):
    """Otimiza uma única imagem: redimensiona, comprime PNG, converte para WebP."""
    try:
        img = Image.open(image_path)
        filename_stem = image_path.stem
        
        report_entry = {
            "filename": image_path.name,
            "original_size_bytes": original_size,
            "original_size_hr": get_human_readable_size(original_size),
            "optimized_png_size_bytes": None,
            "optimized_png_size_hr": "N/A",
            "webp_size_bytes": None,
            "webp_size_hr": "N/A",
            "original_dimensions": img.size,
            "new_dimensions": img.size, # Inicializa com as dimensões originais
            "errors": []
        }

        # 1. Redimensionar (se necessário)
        target_w, target_h = get_target_dimensions(filename_stem)
        current_w, current_h = img.size

        resized = False
        if target_w is not None or target_h is not None:
            new_w, new_h = current_w, current_h
            if target_w is not None and target_h is not None: # Ambas dimensões especificadas
                new_w, new_h = target_w, target_h
                # Para manter a proporção ao máximo, podemos fazer um 'contain'
                # img.thumbnail((new_w, new_h), Image.Resampling.LANCZOS)
                # Mas as regras parecem ser de 'max-width' e 'max-height', então vamos redimensionar diretamente
                # Se for para caber DENTRO das dimensões, mantendo proporção:
                aspect_ratio = current_w / current_h
                if new_w / new_h > aspect_ratio: # A caixa alvo é mais larga que a imagem
                    new_w = int(new_h * aspect_ratio)
                else: # A caixa alvo é mais alta ou igual à imagem
                    new_h = int(new_w / aspect_ratio)
                
                # Garantir que não exceda as dimensões máximas
                new_w = min(new_w, target_w)
                new_h = min(new_h, target_h)

            elif target_w is not None: # Apenas largura especificada
                if current_w > target_w:
                    new_w = target_w
                    new_h = int(target_w * current_h / current_w)
            elif target_h is not None: # Apenas altura especificada
                 if current_h > target_h:
                    new_h = target_h
                    new_w = int(target_h * current_w / current_h)
            
            if (new_w, new_h) != (current_w, current_h):
                print(f"    Redimensionando {image_path.name} de {current_w}x{current_h} para {new_w}x{new_h}")
                img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
                report_entry["new_dimensions"] = img.size
                resized = True
        
        # 2. Salvar PNG otimizado (sobrescrever o original)
        # Pillow otimiza PNGs automaticamente com optimize=True.
        # compress_level adiciona mais compressão (0-9, 9 é max).
        try:
            img.save(image_path, format="PNG", optimize=True, compress_level=PNG_COMPRESS_LEVEL)
            optimized_png_size = image_path.stat().st_size
            report_entry["optimized_png_size_bytes"] = optimized_png_size
            report_entry["optimized_png_size_hr"] = get_human_readable_size(optimized_png_size)
            print(f"    PNG otimizado salvo: {image_path.name} ({get_human_readable_size(optimized_png_size)})")
        except Exception as e:
            error_msg = f"Erro ao salvar PNG otimizado para {image_path.name}: {e}"
            print(f"    {error_msg}")
            report_entry["errors"].append(error_msg)


        # 3. Converter e salvar WebP
        webp_path = image_path.with_suffix(".webp")
        try:
            # Se a imagem original era RGBA (com transparência), mantenha.
            if img.mode == 'RGBA' or 'A' in img.mode:
                 img.save(webp_path, format="WEBP", quality=WEBP_QUALITY, lossless=False, method=6, alpha_quality=100)
            else:
                # Para RGB, podemos tentar lossless se a qualidade for alta, ou lossy.
                # method=6 é o mais lento mas geralmente o melhor.
                img.save(webp_path, format="WEBP", quality=WEBP_QUALITY, lossless=False, method=6)

            webp_size = webp_path.stat().st_size
            report_entry["webp_size_bytes"] = webp_size
            report_entry["webp_size_hr"] = get_human_readable_size(webp_size)
            print(f"    WebP salvo: {webp_path.name} ({get_human_readable_size(webp_size)})")
        except Exception as e:
            error_msg = f"Erro ao converter para WebP {image_path.name}: {e}"
            print(f"    {error_msg}")
            report_entry["errors"].append(error_msg)
            if webp_path.exists(): # Tenta remover WebP parcial se falhou
                webp_path.unlink()

        return report_entry

    except Exception as e:
        error_msg = f"Erro CRÍTICO ao processar {image_path.name}: {e}"
        print(f"    {error_msg}")
        return {
            "filename": image_path.name,
            "original_size_bytes": original_size,
            "original_size_hr": get_human_readable_size(original_size),
            "errors": [error_msg]
        }

# --- Script Principal ---
def main():
    ensure_dir_exists(SOURCE_FOLDER)
    ensure_dir_exists(BACKUP_FOLDER)
    ensure_dir_exists(REPORT_FILE.parent) # Garante que a pasta do script exista

    report_data = []
    total_original_size = 0
    total_optimized_png_size = 0
    total_webp_size = 0
    processed_files = 0
    skipped_files = 0

    print(f"Iniciando otimização de imagens em: {SOURCE_FOLDER.resolve()}")
    print(f"Os arquivos originais serão copiados para: {BACKUP_FOLDER.resolve()}")
    print("-" * 30)

    # Buscar arquivos PNG, JPG e JPEG
    source_files = (list(SOURCE_FOLDER.glob("*.png")) + 
                   list(SOURCE_FOLDER.glob("*.jpg")) + 
                   list(SOURCE_FOLDER.glob("*.jpeg")))
    
    if not source_files:
        print("Nenhum arquivo de imagem (.png, .jpg, .jpeg) encontrado na pasta de origem.")
        return

    for image_file in source_files:
        if not image_file.is_file():
            continue

        print(f"\nProcessando: {image_file.name}")

        # 1. Backup
        backup_file_path = BACKUP_FOLDER / image_file.name
        try:
            if not backup_file_path.exists(): # Só faz backup se não existir
                shutil.copy2(image_file, backup_file_path)
                print(f"  Backup criado: {backup_file_path}")
            else:
                print(f"  Backup já existe: {backup_file_path}")
        except Exception as e:
            print(f"  ERRO ao criar backup para {image_file.name}: {e}")
            skipped_files +=1
            report_data.append({
                "filename": image_file.name,
                "errors": [f"Erro de backup: {e}"]
            })
            continue
        
        original_size = image_file.stat().st_size
        total_original_size += original_size

        # 2. Otimizar
        entry_report = optimize_image(image_file, original_size)
        report_data.append(entry_report)

        if entry_report.get("optimized_png_size_bytes"):
            total_optimized_png_size += entry_report["optimized_png_size_bytes"]
        if entry_report.get("webp_size_bytes"):
            total_webp_size += entry_report["webp_size_bytes"]
        
        if not entry_report.get("errors"):
            processed_files += 1
        else:
            skipped_files +=1


    # 3. Gerar Relatório
    print("\n" + "-" * 30)
    print("Gerando relatório...")
    with open(REPORT_FILE, "w", encoding="utf-8") as f:
        f.write("Relatório de Otimização de Imagens\n")
        f.write("=" * 40 + "\n\n")
        
        for entry in report_data:
            f.write(f"Arquivo: {entry['filename']}\n")
            f.write(f"  Tamanho Original: {entry.get('original_size_hr', 'N/A')} ({entry.get('original_size_bytes', 'N/A')} bytes)\n")
            f.write(f"  Dimensões Originais: {entry.get('original_dimensions', 'N/A')}\n")
            if entry.get("new_dimensions") != entry.get("original_dimensions"):
                 f.write(f"  Novas Dimensões: {entry.get('new_dimensions', 'N/A')}\n")
            f.write(f"  PNG Otimizado: {entry.get('optimized_png_size_hr', 'N/A')}")
            if entry.get("optimized_png_size_bytes") and entry.get("original_size_bytes"):
                reduction_png = 100 * (1 - entry["optimized_png_size_bytes"] / entry["original_size_bytes"])
                f.write(f" (Redução: {reduction_png:.2f}%)\n")
            else:
                f.write("\n")
            f.write(f"  WebP Gerado: {entry.get('webp_size_hr', 'N/A')}")
            if entry.get("webp_size_bytes") and entry.get("original_size_bytes"):
                reduction_webp = 100 * (1 - entry["webp_size_bytes"] / entry["original_size_bytes"])
                f.write(f" (Redução sobre original: {reduction_webp:.2f}%)\n")
            else:
                f.write("\n")
            
            if entry.get("errors"):
                f.write("  Erros:\n")
                for err in entry["errors"]:
                    f.write(f"    - {err}\n")
            f.write("-" * 20 + "\n")

        f.write("\nResumo Geral:\n")
        f.write(f"  Arquivos de imagem processados: {processed_files}\n")
        f.write(f"  Arquivos com erro/pulados: {skipped_files}\n")
        f.write(f"  Tamanho Original Total: {get_human_readable_size(total_original_size)}\n")
        f.write(f"  Tamanho PNG Otimizado Total: {get_human_readable_size(total_optimized_png_size)}\n")
        if total_original_size > 0:
            overall_png_reduction = 100 * (1 - total_optimized_png_size / total_original_size)
            f.write(f"    Redução Total (PNG vs Original): {overall_png_reduction:.2f}%\n")
        f.write(f"  Tamanho WebP Total: {get_human_readable_size(total_webp_size)}\n")
        if total_original_size > 0 and total_webp_size > 0 : # Evitar divisão por zero se nenhum webp foi gerado
            overall_webp_reduction = 100 * (1 - total_webp_size / total_original_size)
            f.write(f"    Redução Total (WebP vs Original): {overall_webp_reduction:.2f}%\n")

    print(f"Relatório salvo em: {REPORT_FILE.resolve()}")
    print("Otimização concluída.")

if __name__ == "__main__":
    # Verificar se a Pillow está instalada
    try:
        from PIL import Image
    except ImportError:
        print("Biblioteca Pillow não encontrada. Por favor, instale com: pip install Pillow")
        exit(1)
    main()
