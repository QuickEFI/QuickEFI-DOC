---
layout: home

hero:
  name: QuickEFI
  text: Un outil simple pour créer un boot Hackintosh
  tagline: Créez vos fichiers de démarrage Hackintosh en quelques minutes, adaptés à votre matériel.
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: Identification du matériel
    details: Lit le CPU, la carte mère, le GPU, la carte son, la carte réseau, le Bluetooth, les disques et l'écran, fournit des indications de compatibilité macOS et permet aussi d'importer le rapport matériel d'une autre machine.
    link: /fr/guide/hardware
    linkText: Voir les informations matériel
  - icon:
      src: /icons/sliders.svg
    title: Assistant de configuration
    details: Recommande un modèle SMBIOS et des kexts selon la plateforme, le nom de code de plateforme et la version de macOS ; le mode simplifié suffit dans la plupart des cas, le mode avancé permet d'éditer tous les champs.
    link: /fr/guide/wizard
    linkText: Ouvrir l'assistant de configuration
  - icon:
      src: /icons/file-code.svg
    title: SSDT personnalisés
    details: Les patchs de base sont recalculés automatiquement selon la plateforme ; extraction des tables ACPI de la machine, import de tables fournies et d'AML locaux, puis fusion dans l'EFI final.
    link: /fr/guide/ssdt
    linkText: En savoir plus sur les SSDT
  - icon:
      src: /icons/usb.svg
    title: USB et EDID
    details: Cochez les ports USB directement dans la page et générez UTBMap.kext ; injectez l'EDID de l'écran par connecteur pour corriger les écrans noirs HDMI/DP.
    link: /fr/guide/usb
    linkText: Personnaliser l'USB
  - icon:
      src: /icons/display.svg
    title: Gestion des thèmes
    details: Installez depuis la boutique de thèmes des thèmes vérifiés par sha256, ou créez votre propre interface de démarrage OpenCore en partant du modèle GoldenGate.
    link: /fr/guide/theme
    linkText: Gérer les thèmes
  - icon:
      src: /icons/package.svg
    title: Utilitaires
    details: Téléchargement et gravure d'images, sources de patchs OCLP, mise à jour des ressources OpenCore/Kext, montage de l'ESP, sauvegarde de l'EFI et gestion des entrées de démarrage UEFI.
    link: /fr/guide/images
    linkText: Parcourir les outils
---

## Trois étapes pour créer le boot

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. Préparation</strong>
    <span>Vérifiez les réglages du BIOS et la version de macOS visée, puis téléchargez l'installateur correspondant à votre plateforme.</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. Configuration</strong>
    <span>Identifiez le matériel et choisissez, dans l'assistant, la plateforme, le modèle, les kexts, les SSDT, l'USB et l'EDID.</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. Génération</strong>
    <span>Produisez d'abord l'EFI dans un dossier pour le vérifier, puis sauvegardez-le et écrivez-le sur la partition ESP.</span>
  </a>
</div>

## Comment fonctionne QuickEFI

- **Priorité au hors-ligne** : l'identification du matériel, la génération de la configuration et le traitement des SSDT/EDID se font entièrement en local, sans envoi d'informations matérielles.
- **Un processus vérifiable** : chaque étape montre la configuration, les kexts et les patchs qui seront écrits, avec un récapitulatif complet avant la génération.
- **Un résultat réversible** : avant l'écriture sur l'ESP, une sauvegarde peut être créée dans `EFI-backup-<timestamp>`, et l'historique conserve un instantané de chaque configuration générée.
- **Aligné sur l'amont** : reprise des règles de configuration de RapidEFI et du flux recommandé par OpenCore/Dortania, avec des mises à jour continues des ressources OpenCore et Kext.
- **Open source et gratuit** : publié sous AGPL-3.0, sans publicité et sans achat intégré.

::: warning Sauvegardez d'abord
QuickEFI ne peut pas garantir qu'un matériel donné démarrera macOS du premier coup. Le résultat généré n'est qu'un point de départ vérifiable : conservez un EFI et un support d'installation récupérables, et sauvegardez vos données importantes avant d'écrire sur un disque.
:::
