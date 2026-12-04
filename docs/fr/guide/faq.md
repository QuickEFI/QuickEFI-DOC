# Questions fréquentes

L'application intègre **44 questions-réponses réparties en 9 catégories**, avec recherche et dépliage global ; elles couvrent l'installation, le BIOS, le GPU/EDID, la carte réseau, l'USB, les SSDT, OCLP, les images et le fonctionnement du logiciel. Cette page présente les questions les plus courantes ; le contenu complet se trouve dans « Questions fréquentes » au sein de l'application.

## Avant l'installation

::: details Quels réglages du BIOS faut-il ?
Secure Boot désactivé, CSM désactivé, UEFI only, SATA=AHCI, Above 4G Decoding activé, Fast Boot désactivé. Les plateformes anciennes ou certains GPU AMD peuvent nécessiter l'activation du CSM ; référez-vous aux indications de la page Informations matériel.
:::

::: details Mon matériel est-il compatible ?
Consultez d'abord les indications de compatibilité dans la page [Informations matériel](./hardware.md). Le vert signifie généralement utilisable, le jaune nécessite des kexts ou des patchs supplémentaires, le rouge signale une incompatibilité. Ces indications ne sont qu'une aide au diagnostic et ne garantissent pas le démarrage.
:::

::: details Quelle version de macOS choisir ?
Privilégiez une version pour laquelle votre matériel dispose d'une solution éprouvée. Les systèmes récents prennent parfois moins bien en charge les anciens GPU et cartes réseau ; inutile non plus de courir après la dernière version sur une plateforme ancienne. L'assistant de configuration filtre les versions disponibles selon la plateforme et le modèle.
:::

## Démarrage et OpenCore

::: details Pas de menu OpenCore au démarrage
Vérifiez que le disque contenant OpenCore est en première position dans l'ordre de démarrage du BIOS, que Secure Boot est désactivé et que `EFI/BOOT/BOOTx64.efi` existe sur l'ESP. Vous pouvez aussi sélectionner ce disque manuellement dans le menu de démarrage du BIOS.
:::

::: details Blocage sur EB ou sur le panneau d'interdiction
Vérifiez d'abord les arguments de démarrage et les Booter Quirks. L'assistant de configuration propose des correctifs courants pour les blocages en EB ; vérifiez également que la version des Kext correspond au macOS cible. Ne modifiez qu'une variable à la fois.
:::

::: details Impossible de démarrer après une modification de la configuration
Chargez la dernière configuration fonctionnelle via l'[Historique](./history.md), ou démarrez depuis la clé USB de secours et restaurez `EFI-backup-*`. Ne continuez pas à écraser l'ESP de manière répétée sur une machine qui ne démarre plus.
:::

## GPU et affichage

::: details Écran noir HDMI/DP
Cela se produit souvent lorsque les connecteurs de l'iGPU Intel ne sont pas correctement mappés. Vous pouvez injecter l'EDID de l'écran dans [EDID personnalisé](./edid.md) et vérifier la configuration des connecteurs du framebuffer. La sortie par le dGPU ne nécessite généralement pas d'injection EDID sur l'iGPU.
:::

::: details Pas d'accélération matérielle sur l'iGPU
Vérifiez que le nom de code de plateforme, le modèle d'iGPU et le profil de framebuffer correspondent. Certains systèmes récents nécessitent un root patch OCLP pour rétablir l'accélération des anciens iGPU. Les plateformes sans iGPU désactivent les options correspondantes.
:::

## Réseau

::: details Le WiFi ne fonctionne pas
Les solutions Intel, Broadcom, Atheros et Qualcomm sont prises en charge différemment. Lorsqu'un patch est nécessaire, l'assistant de configuration ajuste OCLP, SIP, AMFI et les arguments de démarrage ; le patch lui-même doit être appliqué en exécutant OCLP dans macOS. Voir [Patchs OCLP](./oclp.md).
:::

::: details Bluetooth indisponible
Le Bluetooth est généralement relié à un port USB interne. Vérifiez que le port correspondant est défini sur « Interne » et reste coché dans [USB personnalisé](./usb.md), puis contrôlez la cohérence entre le Kext Bluetooth et le mappage des ports USB.
:::

## USB et périphériques

::: details Certains ports USB ne fonctionnent pas
Relancez le scan et cochez les ports réellement utilisés ; rappelez-vous qu'un connecteur USB3 occupe à la fois un port USB2 et un port USB3. macOS reconnaît généralement au maximum 15 ports par contrôleur : si les ports sont trop nombreux, il faut réduire la sélection.
:::

::: details Réveil immédiat après la mise en veille
Définissez les ports internes (Bluetooth, webcam, etc.) sur « Interne » et retirez le mappage des ports inutilisés. Vous pouvez aussi vérifier les réglages liés à la veille, comme `USBWakeFixup`.
:::

## Images et disques

::: details Échec de l'écriture sur la clé USB
Vérifiez que la clé USB n'est pas utilisée par un autre programme, que la capacité du disque cible est suffisante et que l'application est lancée en tant qu'administrateur. L'écriture d'un DMG sous Windows nécessite `dmg2img.exe` ; la restauration RDR nécessite R-Drive Image. Voir [Gestion des images](./images.md).
:::

::: details Windows a disparu après l'écriture sur l'ESP
QuickEFI n'écrase que `EFI/BOOT` et `EFI/OC` et ne supprime pas `EFI/Microsoft`. Si l'entrée de démarrage Windows a disparu, sélectionnez Windows manuellement dans le menu de démarrage du BIOS, ou reconstruisez l'entrée avec la réparation du démarrage Windows. Voir [Gestion du démarrage](./boot.md).
:::

## Divers

::: details La génération de l'EFI nécessite-t-elle des droits administrateur ?
L'écriture dans un dossier ne les nécessite pas ; l'écriture sur l'ESP, l'énumération et le montage des partitions ainsi que la lecture des tables ACPI locales les nécessitent. Sans élévation de privilèges, les boutons concernés affichent un message.
:::

::: details Pourquoi le succès du premier coup ne peut-il pas être garanti ?
Un Hackintosh dépend fortement de la révision exacte du matériel, du BIOS, du firmware et de la version du système. QuickEFI fournit un point de départ vérifiable et réversible, mais la validation et les ajustements sur la machine réelle restent indispensables.
:::
