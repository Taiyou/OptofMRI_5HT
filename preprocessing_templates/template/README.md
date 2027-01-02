# Mouse templates for the SPM preprocessing example

These four NIfTI files come from the template directory used for the Grandjean CBV replication. Their original headers and voxel values are preserved. See [Templates for In Vivo Mouse Brain](https://www.nitrc.org/projects/tpm_mouse/) and [Hikishima et al. (2017)](https://doi.org/10.1038/s41598-017-00148-1) for the template resource cited by this project. These local files have not been cross-checked against a distribution release. Third-party terms apply. Verify redistribution terms before publishing these copies.

| File | Contents | Use |
| --- | --- | --- |
| [TPM_mouse_grey.nii](TPM_mouse_grey.nii) | Grey matter probability | Tissue prior selected by [normalization.m](../normalization.m) |
| [TPM_mouse_white.nii](TPM_mouse_white.nii) | White matter probability | Companion prior |
| [TPM_mouse_csf.nii](TPM_mouse_csf.nii) | Cerebrospinal fluid probability | Companion prior |
| [T2_brain_mouse_fMRI.nii](T2_brain_mouse_fMRI.nii) | Anatomical T2 template | Anatomical reference |

## Using the templates

The [SPM12 example](../preprocessing2.m) contains absolute paths for sub-572, session 4, run 1. In a working copy, replace the path in the normalization batch's `eoptions.tpm` field with the absolute path to this folder's `TPM_mouse_grey.nii`. The batch estimates the deformation from the animal's FLASH image. Its other image paths and the slice acquisition parameters must also match the run. Review the file deletion and move commands before executing the example.

Each volume has 130 × 110 × 200 voxels. The three tissue priors share a voxel-to-world transform. The T2 image has its own transform. The [atlas registration T2](../../AllenBrainAtlas/normalization/T2_brain_template_mouse.nii) has identical voxel intensities to the T2 copy here, with a different header transform. Preserve the header for each workflow and check alignment in world coordinates before overlaying maps.

To verify the four files on macOS, run `shasum -a 256 -c SHA256SUMS` in this folder.
